import type { StudioSeoPage as StudioSeoPageData } from './studioSeoData';

import { aboutPath, contactEmail, labs, projectsPath } from './studioContent';

export function StudioSeoPage({ page }: { page: StudioSeoPageData }) {
  const ctaHref = page.ctaHref ?? `mailto:${contactEmail}?subject=${encodeURIComponent(page.subject)}`;
  const ctaLabel = page.ctaLabel ?? 'Produktidee besprechen';

  return (
    <main className={page.discipline ? 'legacy-main legacy-main--portfolio' : 'legacy-main'} id="main-content" tabIndex={-1}>
      <header className="hero">
        <div className="hero-content">
          <p className="eyebrow eyebrow-chip">{page.eyebrow}</p>
          <h1>{page.headline}</h1>
          {page.discipline && <p className="legacy-portfolio-discipline" lang="en">{page.discipline}</p>}
          <p className="hero-copy">{page.intro}</p>
          <div className="hero-actions">
            <a className="primary-link" href={ctaHref}>{ctaLabel}</a>
            <a className="secondary-link" href="#inhalte">Mehr erfahren</a>
          </div>
          {page.path === '/product-studio' && <p className="legacy-crosslink">Die digitale Produktarbeit ist heute im <a href={labs.ai.path}>AI Lab</a> gebündelt. <a href={aboutPath}>Über das Studio</a></p>}
          {page.path === '/produkte' && <p className="legacy-crosslink"><a href={projectsPath}>Alle Projekte aus AI Lab und 3D Lab</a></p>}
        </div>
      </header>
      <div className="legacy-body" id="inhalte">
        {page.sections.map((section) => (
          <section className="content-section" key={section.title}>
            <div className="section-heading"><h2>{section.title}</h2></div>
            <div className="vision-grid">
              {section.paragraphs.map((paragraph) => (
                <p dangerouslySetInnerHTML={{ __html: paragraph }} key={paragraph} />
              ))}
            </div>
          </section>
        ))}
        <section className="contact-section">
          <p className="eyebrow">Product Studio</p>
          <h2>{page.ctaTitle}</h2>
          <p>{page.ctaText}</p>
          <a href={ctaHref}>{ctaLabel}</a>
        </section>
      </div>
    </main>
  );
}
