import { estate } from '@/data/properties';
export function EnjoyTheLagosAccess() {
  return (
    <div className="evc-1rvetgy">
      <div className="evc-1uajpju" />
      <div className="evc-sca8v5">
        <div className="evc-2lb27j">
          <div className="evc-1vxh0hs" data-evc-component-type="RichTextContainer">
            <h6 className="evc-text t-143">
              Description
            </h6>
          </div>
        </div>
        <div className="evc-1skffm1">
          <div className="evc-199hdk2" data-evc-component-type="RichTextContainer">
            <p className="evc-text t-119">
              {estate('the-providence').descriptionParagraphs[0]!}
            </p>
          </div>
        </div>
        <div className="evc-1pj32uf">
          <div className="evc-hc42ls" data-evc-component-type="RichTextContainer">
            <p className="evc-text t-121">
              {estate('the-providence').descriptionParagraphs[1]!}
            </p>
            <p className="evc-text t-121">
              <br className="evc-text trailing-break" />
            </p>
            <p className="evc-text t-121">
              {estate('the-providence').cardSummary}
            </p>
          </div>
        </div>
      </div>
      <div className="evc-2cduzi" />
      <div className="evc-1gono6a">
        <div className="evc-1ok3w3d">
          <div className="evc-1hqhfxr" data-evc-component-type="RichTextContainer">
            <h6 className="evc-text t-143">
              Estate Features
            </h6>
          </div>
        </div>
        <div className="evc-1pt5vo9">
          <div className="evc-1lwfi3e" data-evc-component-type="RichTextContainer">
            <p className="evc-text t-131">
              {`• ${estate('the-providence').features[0]!}`}
              <br className="evc-text" />
              {`• ${estate('the-providence').features[1]!}`}
              <br className="evc-text" />
              {`• ${estate('the-providence').features[2]!}`}
              <br className="evc-text" />
              {`• ${estate('the-providence').features[3]!}`}
              <br className="evc-text" />
              {`• ${estate('the-providence').features[4]!}`}
              <br className="evc-text" />
              {`• ${estate('the-providence').features[5]!}`}
              <br className="evc-text" />
              {`• ${estate('the-providence').features[6]!}`}
              <br className="evc-text" />
              {`• ${estate('the-providence').features[7]!}`}
            </p>
          </div>
        </div>
      </div>
      <div className="evc-phulcv" />
      <div className="evc-19e7jyk">
        <div className="evc-15jokla">
          <div className="evc-13y1fky" data-evc-component-type="RichTextContainer">
            <h6 className="evc-text t-143">
              Documents to be Received
            </h6>
          </div>
        </div>
        <div className="evc-w5hm9v">
          <div className="evc-nelw5a" data-evc-component-type="RichTextContainer">
            <p className="evc-text t-131">
              {`• ${estate('the-providence').documents![0]!}`}
              <br className="evc-text" />
              {`• ${estate('the-providence').documents![1]!}`}
              <br className="evc-text" />
              {`• ${estate('the-providence').documents![2]!}`}
              <br className="evc-text" />
              {`• ${estate('the-providence').documents![3]!}`}
              <br className="evc-text" />
              {`• ${estate('the-providence').documents![4]!}`}
              <br className="evc-text" />
              {`• ${estate('the-providence').documents![5]!}`}
            </p>
          </div>
        </div>
      </div>
      <div className="evc-xrmcbi" />
    </div>
  );
}
