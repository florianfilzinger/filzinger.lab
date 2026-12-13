import { ProcessDrawing, StudioVisual } from './StudioVisuals';
import { BusinessSimulationReport } from './BusinessSimulationReport';
import type { ReactNode } from 'react';
import { aboutPath, aiProjects, contactEmail, labs, makerWorldProfile, physicalProcess, physicalProjects, projectsPath, studioName, type Project } from './studioContent';

export function StudioHero({ label, title, subtitle, intro, detail, children, art, variant }: {
  label: string;
  title: ReactNode;
  subtitle?: ReactNode;
  intro: string;
  detail?: ReactNode;
  children?: ReactNode;
  art?: ReactNode;
  variant?: 'home' | 'ai' | 'physical' | 'case';
}) {
  return (
    <header className={variant ? `studio-hero studio-hero--${variant}` : 'studio-hero'}>
      <div className="studio-hero__copy">
        <p className="studio-label">{label}</p>
        <h1>{title}</h1>
        {subtitle}
        <p className="studio-intro">{intro}</p>
        {detail}
        {children && <div className="studio-actions">{children}</div>}
      </div>
      {art}
    </header>
  );
}

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return <a className="studio-link" href={href}>{children} <span aria-hidden="true">↗</span></a>;
}

function StudioContact() {
  return (
    <section className="studio-section studio-contact" id="contact">
      <div>
        <h2>Kontakt</h2>
        <p>Für Fragen zu einem Projekt, den Labs oder einem eigenen Produktvorhaben.</p>
      </div>
      <div className="studio-contact__links">
        <TextLink href={`mailto:${contactEmail}`}>{contactEmail}</TextLink>
        <TextLink href={`mailto:${contactEmail}?subject=${encodeURIComponent('Early Access / Alpha Updates')}`}>Produkt-Updates anfragen</TextLink>
      </div>
    </section>
  );
}

export function StudioHome() {
  return (
    <main className="studio-main" id="main-content" tabIndex={-1}>
      <div id="hero">
        <StudioHero
          label={studioName}
          title={<span lang="en">From intelligence <em>to reality.</em></span>}
          intro="Unabhängiges Studio für KI, Software Engineering und physische Produktentwicklung."
          variant="home"
          art={<StudioVisual kind="studio" />}
        >
          <TextLink href={labs.ai.path}>AI Lab</TextLink>
          <TextLink href={labs.physical.path}>3D Lab</TextLink>
        </StudioHero>
      </div>
      <section className="studio-section" id="labs" aria-labelledby="labs-title">
        <div className="studio-section__heading" id="vision">
          <h2 id="labs-title" lang="en">One Studio. Two Labs.</h2>
        </div>
        <div className="studio-labs">
          {(['ai', 'physical'] as const).map((kind) => {
            const lab = labs[kind];
            return (
              <article className={`studio-lab studio-lab--${kind}`} key={lab.path}>
                <a className="studio-lab__link" href={lab.path} aria-labelledby={`lab-name-${kind} lab-action-${kind}`} aria-describedby={`lab-summary-${kind}`}>
                  <StudioVisual kind={kind} preview />
                  <div className="studio-lab__caption">
                    <p className="studio-label">{lab.discipline}</p>
                    <h3 id={`lab-name-${kind}`}>{lab.name}</h3>
                    <p className="studio-lab__teaser" id={`lab-summary-${kind}`}>{lab.teaser}</p>
                    <span className="studio-lab__action" id={`lab-action-${kind}`}>Entdecken <span aria-hidden="true">↗</span></span>
                  </div>
                </a>
              </article>
            );
          })}
        </div>
      </section>
      <section className="studio-section" id="products">
        <div className="studio-section__heading"><h2>Aus dem Studio</h2><TextLink href={projectsPath}>Alle Projekte</TextLink></div>
        <ProjectList projects={aiProjects.slice(0, 1)} />
      </section>
      <section className="studio-section studio-index" id="discover" aria-label="Studio und Publikationen">
        <div id="about">
          <h2>Über das Studio</h2>
          <p id="factory">Florian Filzinger verbindet Produktstrategie, Systemarchitektur und praktische Entwicklung.</p>
          <TextLink href={aboutPath}>Studio kennenlernen</TextLink>
        </div>
        <div>
          <h2>Dokumentation</h2>
          <p>Produktentscheidungen, Architektur und Erfahrungen aus der Entwicklung.</p>
          <TextLink href="/case-studies">Case Studies</TextLink>
          <TextLink href="/wissen">Wissen</TextLink>
        </div>
      </section>
      <StudioContact />
    </main>
  );
}

function ProjectList({ projects }: { projects: readonly Project[] }) {
  return (
    <div className="studio-projects">
      {projects.map((project) => {
        const hasReport = project.preview === 'business-simulation-report';
        const hasMedia = hasReport || !!project.images?.length;
        const links = [
          [project.caseStudy, 'Case Study lesen'],
          [project.showcase, 'Project Showcase ansehen'],
          [project.details, 'Produktdetails'],
          [project.live, 'Produktwebsite'],
          [project.demo, 'Live-Demo'],
          [project.github, 'GitHub'],
          [project.makerWorld, 'Modell auf MakerWorld'],
          [project.download, 'Modelldatei herunterladen'],
        ] as const;

        return (
          <article className={hasMedia ? 'studio-project studio-project--media' : 'studio-project'} key={project.name}>
            <div className="studio-project__copy">
              <div className="studio-project__heading">
                <p className="studio-label">{project.status}</p>
                <h3>{project.name}</h3>
              </div>
              <div className="studio-project__description">
                <p>{project.summary}</p>
                {(project.problem || project.approach || project.stack?.length || project.material || project.construction) && <dl className="studio-facts">
                  {project.problem && <div><dt>Ausgangslage</dt><dd>{project.problem}</dd></div>}
                  {project.approach && <div><dt>Ansatz</dt><dd>{project.approach}</dd></div>}
                  {project.material && <div><dt>Material</dt><dd>{project.material}</dd></div>}
                  {project.construction && <div><dt>Konstruktion</dt><dd>{project.construction}</dd></div>}
                  {!!project.stack?.length && <div><dt>Technologien</dt><dd>{project.stack.join(', ')}</dd></div>}
                </dl>}
                <div className="studio-actions">
                  {links.map(([href, label]) => href && <TextLink href={href} key={label}>{label}<span className="sr-only"> für {project.name}</span></TextLink>)}
                </div>
              </div>
            </div>
            {hasMedia && <div className={hasReport ? 'studio-project__media studio-project__media--report' : 'studio-project__media'}>
              {hasReport && <BusinessSimulationReport />}
              {project.images?.map(({ caption, ...image }) => (
                <figure key={image.src}>
                  <img {...image} loading="lazy" decoding="async" />
                  {caption && <figcaption>{caption}</figcaption>}
                </figure>
              ))}
            </div>}
          </article>
        );
      })}
    </div>
  );
}

function PhysicalGallery() {
  return (
    <>
      {physicalProjects.length > 0 && <ProjectList projects={physicalProjects} />}
      {makerWorldProfile.url && <TextLink href={makerWorldProfile.url}>3D Lab auf MakerWorld</TextLink>}
    </>
  );
}

export function LabPage({ kind }: { kind: keyof typeof labs }) {
  const lab = labs[kind];
  const hasGallery = physicalProjects.length > 0 || !!makerWorldProfile.url;
  const title = lab.headline.map((phrase) => <span className="studio-hero__phrase" key={phrase}>{phrase}{' '}</span>);
  return (
    <main className="studio-main" id="main-content" tabIndex={-1}>
      <StudioHero label={lab.name} title={title} intro={lab.description} variant={kind} art={<StudioVisual kind={kind} />}>
        <a className="studio-button" href={kind === 'physical' && !hasGallery ? '#prozess' : '#lab-projekte'}>
          {kind === 'ai' ? 'AI-Projekte ansehen' : hasGallery ? 'Project Showcases ansehen' : 'Entwicklungsprozess'} <span aria-hidden="true">↓</span>
        </a>
      </StudioHero>
      <section className="studio-section studio-split">
        <h2>Schwerpunkte</h2>
        <ul className="studio-topics" role="list">{lab.topics.map((topic) => <li key={topic}>{topic}</li>)}</ul>
      </section>
      {kind === 'physical' && (
        <section className="studio-section" id="prozess">
          <div className="studio-section__heading">
            <h2 id={hasGallery ? undefined : 'lab-projekte'}>Vom Entwurf zum Produkt</h2>
            <p>Schon beim Konstruieren zählen Einbau, Material und Fertigung. Bei vernetzten oder robotischen Bauteilen werden Mechanik, Elektronik und Steuerungssoftware gemeinsam erprobt.</p>
          </div>
          <ol className="studio-process" role="list">
            {physicalProcess.map(([title, detail], index) => (
              <li key={title}>
                <div className="studio-process__drawing"><ProcessDrawing step={index} /></div>
                <h3>{title}</h3>
                <p>{detail}</p>
              </li>
            ))}
          </ol>
          <p className="studio-process__note">Ergebnisse aus der Validierung fließen bei Bedarf zurück in die Konstruktion.</p>
        </section>
      )}
      {(kind === 'ai' || hasGallery) && (
        <section className="studio-section" id="lab-projekte">
          <div className="studio-section__heading"><h2>{kind === 'ai' ? 'AI-Projekte und Case Studies' : physicalProjects.length ? 'Project Showcases' : 'MakerWorld'}</h2></div>
          {kind === 'ai' ? <ProjectList projects={aiProjects} /> : <PhysicalGallery />}
        </section>
      )}
      <StudioContact />
    </main>
  );
}

export function ProjectsPage() {
  return (
    <main className="studio-main" id="main-content" tabIndex={-1}>
      <StudioHero label={studioName} title="Projekte" intro="Eigene Anwendungen und physische Produktentwicklung. Der Status zeigt, welche Projekte bereits veröffentlicht sind und welche sich noch in Entwicklung befinden." />
      <section className="studio-section">
        <div className="studio-section__heading"><h2>AI Lab</h2><TextLink href="/case-studies/">Zu den Case Studies</TextLink></div>
        <ProjectList projects={aiProjects} />
      </section>
      <section className="studio-section studio-projects-physical">
        <div className="studio-section__heading">
          <h2>3D Lab</h2>
          <TextLink href={`${labs.physical.path}#lab-projekte`}>Zu den Project Showcases</TextLink>
        </div>
        <PhysicalGallery />
      </section>
      <StudioContact />
    </main>
  );
}

export function AboutPage() {
  return (
    <main className="studio-main" id="main-content" tabIndex={-1}>
      <StudioHero label={studioName} title="Über das Studio" intro="filzinger.lab ist das unabhängige Entwicklungsstudio von Florian Filzinger. Es verbindet Produktstrategie, Software Engineering und physische Konstruktion." />
      <section className="studio-section studio-founder">
        <div>
          <h2>Florian Filzinger</h2>
          <p className="studio-label">Gründer &amp; Lead Engineer</p>
          <p>Im Studio beginnt ein Projekt mit einer konkreten Frage. Im AI Lab kann das ein verstreuter Arbeitsablauf sein. Im 3D Lab geht es zum Beispiel darum, wie ein Teil in eine vorhandene Konstruktion passt. Die Arbeit führt über einen überprüfbaren Entwurf zu einem Prototyp, der sich praktisch erproben lässt.</p>
          <p>Strategische KI-Beratung, Prozessanalyse und Wissensvermittlung gehören zur eigenständigen Marke Filzinger AI Consulting.</p>
          <TextLink href="https://filzinger-ai.de/">Filzinger AI Consulting</TextLink>
        </div>
        <img src="/studio/florian-filzinger.webp" alt="Porträt von Florian Filzinger" width="840" height="673" loading="lazy" decoding="async" />
      </section>
      <StudioContact />
    </main>
  );
}
