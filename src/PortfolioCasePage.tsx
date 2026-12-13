import { StudioHero, TextLink } from './StudioPages';
import { PortfolioImage } from './PortfolioImage';
import { contactEmail } from './studioContent';
import type { PortfolioCaseStudy } from './portfolioCaseStudies';

function WorkflowOverview({ workflow }: { workflow: NonNullable<PortfolioCaseStudy['workflow']> }) {
  return (
    <figure className="studio-portfolio__workflow studio-portfolio__cover">
      <figcaption className="studio-label">Workflow-Architektur</figcaption>
      <div className="studio-portfolio__intake">
        <strong>{workflow.intake.title}</strong>
        <p>{workflow.intake.detail}</p>
      </div>
      <ul className="studio-portfolio__branches" role="list">
        {workflow.branches.map(({ title, detail }) => (
          <li key={title}><strong>{title}</strong><p>{detail}</p></li>
        ))}
      </ul>
    </figure>
  );
}

export function PortfolioCasePage({ page }: { page: PortfolioCaseStudy }) {
  return (
    <main className="studio-main studio-portfolio" id="main-content" tabIndex={-1}>
      <article>
        <StudioHero
          label={page.eyebrow}
          title={page.displayHeadline ?? page.headline}
          subtitle={<p className="studio-portfolio__discipline" lang="en">{page.discipline}</p>}
          intro={page.intro}
          art={page.cover ? <PortfolioImage image={page.cover} cover /> : page.workflow && <WorkflowOverview workflow={page.workflow} />}
        >
          <TextLink href="/case-studies/">Alle Case Studies</TextLink>
        </StudioHero>
        {page.sections.map(({ title, paragraphs, flow, stack, image, metricGroups }) => (
          <section className="studio-section" key={title}>
            <div className="studio-section__heading"><h2>{title}</h2></div>
            <div className={image ? 'studio-portfolio__section-with-image' : undefined}>
              <div className="studio-portfolio__prose">
                {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {flow && <ol className="studio-portfolio__flow">{flow.map((step) => (
                  <li key={step.title}><strong>{step.title}</strong><p>{step.detail}</p></li>
                ))}</ol>}
              </div>
              {image && <PortfolioImage image={image} />}
            </div>
            {stack && <dl className="studio-portfolio__stack">{stack.map(({ title, detail }) => (
              <div key={title}><dt>{title}</dt><dd>{detail}</dd></div>
            ))}</dl>}
            {metricGroups && <div className="studio-portfolio__model">{metricGroups.map((group) => (
              <section key={group.title}>
                <h3>{group.title}</h3>
                <dl>{group.values.map(({ label, value }) => (
                  <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
                ))}</dl>
              </section>
            ))}</div>}
          </section>
        ))}
        <section className="studio-section studio-contact">
          <div><h2>{page.ctaTitle}</h2><p>{page.ctaText}</p></div>
          <div className="studio-contact__links">
            <a className="studio-button" href={`mailto:${contactEmail}?subject=${encodeURIComponent(page.subject)}`}>{page.ctaLabel} <span aria-hidden="true">↗</span></a>
          </div>
        </section>
      </article>
    </main>
  );
}
