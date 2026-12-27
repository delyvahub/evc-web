import { CONTACT_CHANNELS } from '@/data/site';
import { ParticleField } from '@/components/motion/ParticleField';
import { Reveal } from '@/components/motion/Reveal';
import { CoverImage } from '@/components/site/Img';
import { SiteLink } from '@/components/site/SiteLink';
import { Heading } from './Heading';
import { MeetOurTeam } from './MeetOurTeam';
import { MeetOurTeam2 } from './MeetOurTeam2';
import { ToBeAReal } from './ToBeAReal';
import { YouWantUsIn } from './YouWantUsIn';
import { YouWantUsIn2 } from './YouWantUsIn2';

export function MakingRealtyDreamsA() {
  return (
    <div className="evc-1wjusfy">
      <div className="evc-16n7d64">
        <div className="evc-je6u98">
          <div className="evc-183wpoq">
            <div className="evc-jqg3j6-container">
              <ParticleField background="var(--bg-ffffff, rgb(255, 255, 255))" />
            </div>
          </div>
          <div className="evc-cyqcxf">
            <div className="evc-1aa9ty1">
              <div className="evc-e051yc">
                <Heading />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="evc-1t9gu49">
        <div className="evc-wb7t3t">
          <div className="evc-132gm8t-container">
            <ParticleField background="var(--bg-ffffff, rgb(255, 255, 255))" />
          </div>
        </div>
        <div className="evc-ha3dxj">
          <div className="evc-xgchvb">
            <div className="evc-id9cvf">
              <div className="evc-1gkg49n">
                <section className="evc-1muten0">
                  <Reveal className="evc-n2otxb" effect="fadeUpSpring">
                    <ToBeAReal />
                  </Reveal>
                  <Reveal className="evc-8z9yfj hidden-xjpu9e" effect="fadeUp2">
                    <div className="evc-y2ujl3" data-evc-component-type="RichTextContainer">
                      <h1 className="evc-text t-92">
                        Our Core Values
                      </h1>
                    </div>
                    <div className="evc-p2vg38">
                      <div className="evc-brqrme">
                        <div className="evc-1j4ikvd">
                          <CoverImage src="/images/OWpPCJM74qX880zpggweZHZ1XE.png" width={72} height={73} fit="contain" />
                        </div>
                        <div className="evc-1uz1zrr" data-evc-component-type="RichTextContainer">
                          <h1 className="evc-text t-371">
                            Transparency
                          </h1>
                        </div>
                      </div>
                      <div className="evc-of4nnb">
                        <div className="evc-1hlyok1">
                          <CoverImage src="/images/pCPAEQjdKHKARYc8HERhc7N5i4.png" width={66} height={75} fit="contain" />
                        </div>
                        <div className="evc-6sui2z" data-evc-component-type="RichTextContainer">
                          <h1 className="evc-text t-371">
                            Innovation
                          </h1>
                        </div>
                      </div>
                      <div className="evc-2ysxc9">
                        <div className="evc-3ztreq">
                          <CoverImage src="/images/AhQnrTJ8yijgf20qC76AsAzs.png" width={44} height={73} fit="contain" />
                        </div>
                        <div className="evc-1f610ym" data-evc-component-type="RichTextContainer">
                          <h1 className="evc-text t-371">
                            Excellence
                          </h1>
                        </div>
                      </div>
                      <div className="evc-qn6fy2">
                        <div className="evc-1w938st">
                          <CoverImage src="/images/AhQnrTJ8yijgf20qC76AsAzs.png" width={44} height={73} fit="contain" />
                        </div>
                        <div className="evc-13bt1vs" data-evc-component-type="RichTextContainer">
                          <h1 className="evc-text t-371">
                            Team Work
                          </h1>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                </section>
              </div>
            </div>
          </div>
        </div>
      </div>
      <MeetOurTeam />
      <YouWantUsIn />
      <MeetOurTeam2 />
      <YouWantUsIn2 />
      <Reveal className="evc-1kjem18" effect="fadeUp2">
        <div className="ssr-variant hidden-xjpu9e">
          <header className="evc-10nqaq1">
            <CoverImage src="/images/8yH9YJttNsrLWE0PQXnT40B8.jpg" width={1024} height={683} sizes="(min-width: 1225.81px) 1060px, (min-width: 1200px) and (max-width: 1224.81px) 1060px, (max-width: 767px) max(100vw - 40px, 1px), (min-width: 768px) and (max-width: 1199px) max(100vw - 140px, 1px)" />
            <div className="evc-1j4cfg5" />
            <div className="evc-1i2lyig">
              <div className="evc-cfvljc" data-evc-component-type="RichTextContainer">
                <h1 className="evc-text t-252">
                  Join our Team
                </h1>
              </div>
              <div className="evc-1t3d1ad" data-evc-component-type="RichTextContainer">
                <h2 className="evc-text t-253">
                  Be part of an innovative team dedicated to reshaping real estate investment by providing a streamlined experience for the modern investor
                </h2>
              </div>
            </div>
            <div className="evc-x0ddvm">
              <SiteLink
                className="evc-1xcb38e evc-kq55gy"
                href={CONTACT_CHANNELS.whatsappHref}
                target="_blank"
              >
                <div className="evc-1w9iela" data-evc-component-type="RichTextContainer">
                  <p className="evc-text t-254">
                    See Open Positions
                  </p>
                </div>
              </SiteLink>
            </div>
          </header>
        </div>
        <div className="ssr-variant hidden-1wo6k7z hidden-6idaw8 hidden-4ry1gz">
          <header className="evc-10nqaq1">
            <CoverImage src="/images/8yH9YJttNsrLWE0PQXnT40B8.jpg" width={1024} height={683} sizes="(min-width: 1225.81px) 1060px, (min-width: 1200px) and (max-width: 1224.81px) 1060px, (max-width: 767px) max(100vw - 40px, 1px), (min-width: 768px) and (max-width: 1199px) max(100vw - 140px, 1px)" />
            <div className="evc-1j4cfg5" />
            <div className="evc-1i2lyig">
              <div className="evc-cfvljc" data-evc-component-type="RichTextContainer">
                <h1 className="evc-text t-379">
                  Join our Team
                </h1>
              </div>
              <div className="evc-1t3d1ad" data-evc-component-type="RichTextContainer">
                <h2 className="evc-text t-380">
                  Be part of an innovative team dedicated to reshaping real estate investment by providing a streamlined experience for the modern investor
                </h2>
              </div>
            </div>
            <div className="evc-x0ddvm">
              <SiteLink
                className="evc-1xcb38e evc-kq55gy"
                href={CONTACT_CHANNELS.whatsappHref}
                target="_blank"
              >
                <div className="evc-1w9iela" data-evc-component-type="RichTextContainer">
                  <p className="evc-text t-254">
                    See Open Positions
                  </p>
                </div>
              </SiteLink>
            </div>
          </header>
        </div>
      </Reveal>
      <Reveal className="evc-17dkbcm" effect="fadeUp2">
        <div className="ssr-variant hidden-xjpu9e hidden-4ry1gz">
          <Reveal
            className="evc-1evh5oc"
            effect="fadeUpDelay300"
            data-evc-component-type="RichTextContainer"
          >
            <div className="evc-text t-1">
              {"Creating"}
              <span className="evc-text t-2">
                {" Homes,"}
              </span>
            </div>
            <div className="evc-text t-3">
              Envisioning Prosperity.
            </div>
          </Reveal>
        </div>
        <div className="ssr-variant hidden-1wo6k7z hidden-6idaw8">
          <Reveal
            className="evc-1evh5oc"
            effect="fadeUpDelay300"
            data-evc-component-type="RichTextContainer"
          >
            <div className="evc-text t-381">
              {"Creating"}
              <span className="evc-text t-2">
                {" Homes,"}
              </span>
            </div>
            <div className="evc-text t-382">
              Envisioning Prosperity.
            </div>
          </Reveal>
        </div>
      </Reveal>
    </div>
  );
}
