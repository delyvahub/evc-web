import { estate } from '@/data/properties';
import { Reveal } from '@/components/motion/Reveal';
import { CoverImage } from '@/components/site/Img';
import { SiteLink } from '@/components/site/SiteLink';

export function RiyadhGolfCity() {
  return (
    <Reveal className="evc-wvp10u" effect="fadeUp2">
      <div className="evc-o8dgrg">
        <div className="evc-119ayd2">
          <CoverImage src="/images/cYaWvddfaKJoHAnZNEXZL1RIPwE.png" width={521} height={520} sizes="(min-width: 1225.81px) 320px, (min-width: 1200px) and (max-width: 1224.81px) 320px, (min-width: 768px) and (max-width: 1199px) 320px, (max-width: 767px) 320px" />
        </div>
        <div className="evc-1ng1z2e" />
        <div className="evc-o2287q">
          <div className="evc-x8aqve">
            <div className="evc-xhh2kp">
              <CoverImage src="/images/HrO43y0sp8u0dS7ypvhghvwjQk.png" width={1048} height={1695} sizes="(min-width: 1225.81px) 17px, (min-width: 1200px) and (max-width: 1224.81px) 17px, (min-width: 768px) and (max-width: 1199px) 17px, (max-width: 767px) 17px" fit="contain" />
            </div>
            <div className="evc-1pnlz48" data-evc-component-type="RichTextContainer">
              <p className="evc-text t-27">
                {estate('riyadh-golf-city').shortLocation}
              </p>
            </div>
          </div>
          <div
            className="evc-6gdswj"
            style={{ transform: 'translateX(-50%)' }}
            data-evc-component-type="RichTextContainer"
          >
            <h3 className="evc-text t-172">
              {estate('riyadh-golf-city').name}
            </h3>
          </div>
          <SiteLink className="evc-1922iai evc-1e47nls" href="/riyadh-golf-city">
            <div className="evc-1fxwrgr" data-evc-component-type="RichTextContainer">
              <p className="evc-text t-29">
                More Details
              </p>
            </div>
          </SiteLink>
        </div>
      </div>
      <div className="evc-175qa8p">
        <div className="evc-16s813s">
          <CoverImage src="/images/ShZHFc2W5LjWZSqlOFseIXtCric.png" width={758} height={536} sizes="(min-width: 1225.81px) 320px, (min-width: 1200px) and (max-width: 1224.81px) 320px, (min-width: 768px) and (max-width: 1199px) 320px, (max-width: 767px) 320px" />
        </div>
        <div className="evc-11qnyam" />
        <div className="evc-1sf60hx">
          <div className="evc-fa20mr">
            <div className="evc-h2sqmc">
              <CoverImage src="/images/HrO43y0sp8u0dS7ypvhghvwjQk.png" width={1048} height={1695} sizes="(min-width: 1225.81px) 17px, (min-width: 1200px) and (max-width: 1224.81px) 17px, (min-width: 768px) and (max-width: 1199px) 17px, (max-width: 767px) 17px" fit="contain" />
            </div>
            <div className="evc-1hr7vn1" data-evc-component-type="RichTextContainer">
              <p className="evc-text t-27">
                {estate('afonja-boulevard').location}.
              </p>
            </div>
          </div>
          <div
            className="evc-7i03o9"
            style={{ transform: 'translateX(-50%)' }}
            data-evc-component-type="RichTextContainer"
          >
            <h3 className="evc-text t-172">
              {estate('afonja-boulevard').name}
            </h3>
          </div>
          <SiteLink className="evc-1pxsl34 evc-1e47nls" href="/">
            <div className="evc-ye0hl1" data-evc-component-type="RichTextContainer">
              <p className="evc-text t-29">
                More Details
              </p>
            </div>
          </SiteLink>
        </div>
      </div>
      <div className="evc-1wnvm64">
        <div className="evc-vsrxj0">
          <CoverImage src="/images/AONfpWfc0Kh6HV9vx9KFwgjydxg.png" width={495} height={350} />
        </div>
        <div className="evc-1flgxfe" />
        <div className="evc-252hi">
          <div className="evc-1fmfcdf">
            <div className="evc-2dlgcr">
              <CoverImage src="/images/HrO43y0sp8u0dS7ypvhghvwjQk.png" width={1048} height={1695} sizes="(min-width: 1225.81px) 17px, (min-width: 1200px) and (max-width: 1224.81px) 17px, (min-width: 768px) and (max-width: 1199px) 17px, (max-width: 767px) 17px" fit="contain" />
            </div>
            <div className="evc-6g7slj" data-evc-component-type="RichTextContainer">
              <p className="evc-text t-27">
                {estate('vision-smart-city').location}.
              </p>
            </div>
          </div>
          <div
            className="evc-mg3j0s"
            style={{ transform: 'translateX(-50%)' }}
            data-evc-component-type="RichTextContainer"
          >
            <h3 className="evc-text t-172">
              {estate('vision-smart-city').name}
            </h3>
          </div>
          <SiteLink className="evc-yvscel evc-1e47nls" href="/">
            <div className="evc-bnz0y2" data-evc-component-type="RichTextContainer">
              <p className="evc-text t-29">
                More Details
              </p>
            </div>
          </SiteLink>
        </div>
      </div>
    </Reveal>
  );
}
