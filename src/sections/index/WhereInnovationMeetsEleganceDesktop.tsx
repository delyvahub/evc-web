import type { CardProject } from '@/components/site/newProjects';
import { CoverImage } from '@/components/site/Img';
import { NestedLink } from '@/components/site/NestedLink';
import { SiteLink } from '@/components/site/SiteLink';

export function WhereInnovationMeetsEleganceDesktop({ project }: { project?: CardProject }) {
  return (
    <SiteLink
      className="evc-zJSiS evc-yynjtv evc-v-yynjtv evc-py66t8"
      style={{ backgroundColor: project?.background ?? 'var(--bg-dce4ea, var(--token-7df4512d-fde4-4dc3-8272-5a2dba68f2c7, rgb(220, 228, 234)))', width: '100%', borderRadius: '24px' }}
    >
      <div className="evc-1umxcnc">
        <div className="evc-nhlghp">
          <div className="evc-17467c1">
            <div className="evc-iv3sbq">
              <div className="evc-1c7j5cj t-228" data-evc-component-type="RichTextContainer">
                <h5 className="evc-text t-45" style={project ? { color: project.titleColor } : undefined}>
                  {project?.name ?? 'Broadway Residentials'}
                </h5>
              </div>
            </div>
            <div className="evc-1pyq8fe t-46" data-evc-component-type="RichTextContainer">
              <p className="evc-text t-47">
                {project?.tagline ?? "“Broadway” is designed for a fuller urban life in the Kwara State University community of Malete, bringing solar power, a serene setting and well-planned homes and plots together for comfort today and value that grows."}
              </p>
            </div>
            <div className="evc-2oerxu t-48" data-evc-component-type="RichTextContainer">
              <p className="evc-text t-49">
                {project?.location ?? 'Malete, Kwara State University.'}
              </p>
            </div>
          </div>
          <div className="evc-73qw6v">
            <div className="evc-15ld62c-container">
              <div
                className="evc-3F3Ys evc-13quw5w evc-v-13quw5w"
                style={{ backgroundColor: project?.accent ?? 'var(--token-cae45f31-57d3-43fb-a70c-d1a24f53e8a5, rgb(33, 40, 59))', borderRadius: '36px' }}
              >
                <div className="evc-5z9j0c-container">
                  <div style={{ display: 'contents' }} />
                </div>
                <div className="evc-1mtm7dv t-50" data-evc-component-type="RichTextContainer">
                  <p className="evc-text t-51">
                    {project?.tags[0] ?? 'Solar Powered Estate'}
                  </p>
                </div>
              </div>
            </div>
            <div className="evc-1qagllu-container">
              <div
                className="evc-3F3Ys evc-13quw5w evc-v-13quw5w"
                style={{ backgroundColor: project?.accent ?? 'var(--token-cae45f31-57d3-43fb-a70c-d1a24f53e8a5, rgb(33, 40, 59))', borderRadius: '36px' }}
              >
                <div className="evc-5z9j0c-container">
                  <div style={{ display: 'contents' }} />
                </div>
                <div className="evc-1mtm7dv t-50" data-evc-component-type="RichTextContainer">
                  <p className="evc-text t-51">
                    {project?.tags[1] ?? 'Available in Studio Apartment, 2 and 3 Bedroom Flat'}
                  </p>
                </div>
              </div>
            </div>
            <div className="evc-8nto9e-container">
              <div
                className="evc-3F3Ys evc-13quw5w evc-v-13quw5w"
                style={{ backgroundColor: project?.accent ?? 'var(--token-cae45f31-57d3-43fb-a70c-d1a24f53e8a5, rgb(33, 40, 59))', borderRadius: '36px' }}
              >
                <div className="evc-5z9j0c-container">
                  <div style={{ display: 'contents' }} />
                </div>
                <div className="evc-1mtm7dv t-50" data-evc-component-type="RichTextContainer">
                  <p className="evc-text t-51">
                    {project?.tags[2] ?? 'Serene Environment'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <NestedLink
          className="evc-t9lgj3 evc-py66t8"
          href={project?.href ?? '/broadway-residentials'}
          data-nested-link="true"
        >
          <div className="evc-1dagx18-container">
            <div className="evc-bGcM3 evc-po6bkp evc-v-po6bkp">
              <div className="evc-7vpjh9 t-230" data-evc-component-type="RichTextContainer">
                <p className="evc-text t-53">
                  View Project
                </p>
              </div>
              <div className="evc-i46y15-container">
                <div style={{ display: 'contents' }} />
              </div>
            </div>
          </div>
        </NestedLink>
      </div>
      <div className="evc-1uejt58">
        <div className="evc-1hrcu0v" style={{ borderRadius: '16px' }}>
          <CoverImage src={project?.image ?? '/images/kbRFYh9OoPZpzrl0d7cY7dJZGk8.png'} width={512} height={379} />
        </div>
        <div className="evc-13oow1d" style={{ borderRadius: '16px' }}>
          <CoverImage src={project?.detailImage ?? '/images/4Tb7BuM5ZXAEoaIlC9k8xdoug.png'} width={2160} height={1059} sizes="(min-width: 1400px) max(min(100vw - 100px, 1280px) - 128px, 1px), (min-width: 1200px) and (max-width: 1399.98px) max(min(100vw - 100px, 1280px) - 128px, 1px)" />
        </div>
      </div>
    </SiteLink>
  );
}
