import { StudioHero, TextLink } from './StudioPages';
import { PortfolioImage } from './PortfolioImage';
import { labs } from './studioContent';
import type { Showcase } from './showcaseData';

export function ProjectShowcasePage({ project }: { project: Showcase }) {
  return (
    <main className={project.coverWide ? 'studio-main studio-portfolio studio-portfolio--wide' : 'studio-main studio-portfolio'} id="main-content" tabIndex={-1}>
      <article>
        <StudioHero
          label="3D Lab · Project Showcase"
          title={project.name}
          subtitle={<><p className="studio-portfolio__discipline" lang="en">{project.discipline}</p><p className="studio-portfolio__status">{project.status}</p></>}
          intro={project.intro}
          art={project.cover && <PortfolioImage image={project.cover} cover />}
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
              {project.gallery.map((image) => <PortfolioImage image={image} key={image.src} />)}
            </div>
          </section>
        )}

        <section className="studio-section">
          <div className="studio-section__heading"><h2>Eigenleistung und Quellen</h2></div>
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
        </section>
      </article>
    </main>
  );
}
