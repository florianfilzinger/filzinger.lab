import { StudioHero, TextLink } from './StudioPages';
import { labs, type ProjectImage } from './studioContent';
import type { Showcase } from './showcaseData';

function ShowcaseImage({ image, cover }: { image: ProjectImage; cover?: boolean }) {
  const { caption, ...attributes } = image;
  return (
    <figure className={cover ? 'studio-showcase__image studio-showcase__cover' : 'studio-showcase__image'}>
      <img {...attributes} loading={cover ? undefined : 'lazy'} decoding="async" />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

export function ProjectShowcasePage({ project }: { project: Showcase }) {
  return (
    <main className="studio-main studio-showcase" id="main-content" tabIndex={-1}>
      <article>
        <StudioHero
          label="3D Lab · Project Showcase"
          title={project.name}
          subtitle={<><p className="studio-case__subtitle" lang="en"><strong>{project.discipline}</strong></p><p className="studio-case__provenance">{project.status}</p></>}
          intro={project.intro}
          art={project.cover && <ShowcaseImage image={project.cover} cover />}
        >
          <TextLink href={`${labs.physical.path}#lab-projekte`}>Alle Project Showcases</TextLink>
        </StudioHero>

        <section className="studio-section">
          <div className="studio-section__heading"><h2>Gestaltung und Fertigung</h2></div>
          <div className="studio-showcase__process">
            {project.sections.map(({ title, paragraphs }) => (
              <section key={title}>
                <h3>{title}</h3>
                {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </section>
            ))}
          </div>
        </section>

        {!!project.gallery?.length && (
          <section className="studio-section">
            <div className="studio-section__heading"><h2>Projektansichten</h2></div>
            <div className="studio-showcase__gallery">
              {project.gallery.map((image) => <ShowcaseImage image={image} key={image.src} />)}
            </div>
          </section>
        )}

        <section className="studio-section">
          <div className="studio-section__heading"><h2>Projektbeiträge und Modellquellen</h2></div>
          <dl className="studio-facts studio-showcase__credits">
            {project.credits.map(({ component, detail, source, license }) => (
              <div key={component}>
                <dt>{component}</dt>
                <dd>{detail}</dd>
                {source && <dd><TextLink href={source.url}>{source.label}</TextLink></dd>}
                {license && <dd>Lizenz {license}</dd>}
              </div>
            ))}
          </dl>
          {project.mediaNote && <p>{project.mediaNote}</p>}
        </section>
      </article>
    </main>
  );
}
