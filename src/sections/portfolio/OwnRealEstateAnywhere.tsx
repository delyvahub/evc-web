import { ScrollLinked } from '@/components/motion/ScrollLinked';
import { Ticker } from '@/components/motion/Ticker';
import { CoverImage } from '@/components/site/Img';

export function OwnRealEstateAnywhere() {
  return (
    <div className="evc-a1fgbi">
      <ScrollLinked
        className="evc-113gagb"
        spring={{ stiffness: 250, damping: 60, mass: 1 }}
        from={{ y: 32 }}
      >
        <div className="evc-1yiwrfm">
          <div className="evc-160o499" />
          <div className="ssr-variant hidden-7odcpq">
            <ScrollLinked
              className="evc-16spyck"
              spring={{ stiffness: 250, damping: 60, mass: 1 }}
              from={{ y: 40 }}
              data-evc-component-type="RichTextContainer"
            >
              <p className="evc-text t-322">
                Own Real-Estate; Anywhere, Everywhere
              </p>
            </ScrollLinked>
          </div>
          <div className="ssr-variant hidden-1977w0o hidden-1yujlsv hidden-1a6m6zs">
            <ScrollLinked
              className="evc-16spyck"
              spring={{ stiffness: 250, damping: 60, mass: 1 }}
              from={{ y: 40 }}
              data-evc-component-type="RichTextContainer"
            >
              <p className="evc-text t-323">
                Own Real-Estate; Anywhere, Everywhere
              </p>
            </ScrollLinked>
          </div>
        </div>
      </ScrollLinked>
      <ScrollLinked
        className="evc-yetffz-container"
        spring={{ stiffness: 250, damping: 60, mass: 1 }}
        from={{ y: 40 }}
      >
        <Ticker speed={20} gap={30} padding={10} align="flex-end" fade>
          <div className="evc-8649tw" style={{ flexShrink: 0 }}>
            <header className="evc-1xj8can">
              <CoverImage src="/images/xp46WWiTXs296X31QgsXnjgmRYY.png" width={299} height={272} />
              <div className="evc-v6phab" />
              <div className="evc-1y9qnr1" data-evc-component-type="RichTextContainer">
                <p className="evc-text t-324">
                  Lagos
                </p>
              </div>
            </header>
          </div>
          <div className="evc-1uzivri" style={{ flexShrink: 0 }}>
            <header className="evc-1v11f8q">
              <CoverImage src="/images/vZy31i5bzUowYqUHfjCYrnCZNbA.png" width={300} height={272} />
              <div className="evc-17rcfs0" />
              <div className="evc-z157db" data-evc-component-type="RichTextContainer">
                <p className="evc-text t-324">
                  Kwara
                </p>
              </div>
            </header>
          </div>
          <div className="evc-q7ry1s" style={{ flexShrink: 0 }}>
            <header className="evc-15x39i5">
              <CoverImage src="/images/CG0yflitJvB9pfz8zc9SvUuBY.jpg" width={300} height={168} />
              <div className="evc-1mgy9fp" />
              <div className="evc-1sme6wr" data-evc-component-type="RichTextContainer">
                <p className="evc-text t-324">
                  Abuja
                </p>
              </div>
            </header>
          </div>
          <div className="evc-1kencck" style={{ flexShrink: 0 }}>
            <header className="evc-105qavb">
              <CoverImage src="/images/FApBAUSAsV1isWwwwB68OOqF9ps.jpg" width={299} height={168} />
              <div className="evc-13k5bzb" />
              <div className="evc-96dlq2" data-evc-component-type="RichTextContainer">
                <p className="evc-text t-324">
                  Oyo
                </p>
              </div>
            </header>
          </div>
          <div className="evc-12hw21g" style={{ flexShrink: 0 }}>
            <header className="evc-55mzpd">
              <CoverImage src="/images/J4YcNOGjFVcdFY3G1BfLPSugicw.png" width={300} height={272} />
              <div className="evc-om067v" />
              <div className="evc-1lqwoet" data-evc-component-type="RichTextContainer">
                <p className="evc-text t-324">
                  Osun
                </p>
              </div>
            </header>
          </div>
          <div className="evc-sm6z0v" style={{ flexShrink: 0 }}>
            <header className="evc-bgbo64">
              <CoverImage src="/images/mjPoHwEzPS1pn0LvP8vMmBWAbwI.jpg" width={300} height={168} />
              <div className="evc-u1zd8r" />
              <div className="evc-1jza8dm" data-evc-component-type="RichTextContainer">
                <p className="evc-text t-324">
                  Rivers
                </p>
              </div>
            </header>
          </div>
          <div className="evc-1fvg7tt" style={{ flexShrink: 0 }}>
            <header className="evc-bzevlx">
              <CoverImage src="/images/3CSxj1b6QPwVlH9Uo2Uzf0CG7Y.png" width={300} height={272} />
              <div className="evc-1og481z" />
              <div className="evc-wcgl11" data-evc-component-type="RichTextContainer">
                <p className="evc-text t-324">
                  Ogun
                </p>
              </div>
            </header>
          </div>
        </Ticker>
      </ScrollLinked>
    </div>
  );
}
