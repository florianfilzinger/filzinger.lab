import { CubeMark } from './StudioVisuals';
import { useEffect, type ReactNode } from 'react';
import { AboutPage, LabPage, ProjectsPage, StudioHome } from './StudioPages';
import { aboutPath, businessSimulationCase, contactEmail, labs, projectsPath, studioName } from './studioContent';
import { BusinessSimulationCasePage } from './BusinessSimulationCasePage';
import { StudioSeoPage } from './StudioSeoPage';
import { DirectoryPage, type DirectoryGroup } from './DirectoryPage';
import { knowledgeSeoPages } from './knowledgeSeoData';
import { getStudioSeoPage, studioSeoPages } from './studioSeoData';
import { getRouteSeo, normalizePath, notFoundSeo, siteUrl, type RouteSeo } from './siteSeo';

const studioLinks = [
  { href: labs.ai.path, label: labs.ai.name },
  { href: labs.physical.path, label: labs.physical.name },
  { href: projectsPath, label: 'Projekte' },
  { href: aboutPath, label: 'Über das Studio' },
];

const businessSimulationPathname = normalizePath(businessSimulationCase.path);
const studioPaths = new Set(['/', businessSimulationPathname, ...studioLinks.map(({ href }) => normalizePath(href))]);
const studioNavigation = [...studioLinks, { href: '/#contact', label: 'Kontakt' }];

const caseStudyPages = studioSeoPages.filter((page) => page.path.startsWith('/case-studies/'));
const caseStudiesOverview = [
  'Die Case Studies von filzinger.lab dokumentieren die Entwicklung eigener Produkte und Demonstratoren. WeightCoach AI ist das erste Live-Produkt des Studios. Das Business Simulation Lab erprobt Management-Reporting mit synthetischen Geschäftsdaten im manuellen Testbetrieb.',
  'WeightCoach AI entstand aus der Frage, wie sich Gewicht, Mahlzeiten und Routinen in einem fokussierten digitalen Produkt zusammenhängend dokumentieren lassen. Verstreute Notizen oder getrennte Anwendungen erschweren einen konsistenten Rückblick. Der Produktkern verbindet deshalb Eingabe, Speicherung und zeitliche Einordnung, ohne medizinische Ursachen festzustellen, Diagnosen zu erstellen oder eine bestimmte Wirkung zu versprechen.',
  'Die Entwicklung konzentrierte sich auf eine verständliche Nutzerführung, stabile Begriffe und ein Datenmodell, das wiederkehrende Einträge sowie spätere Rückblicke unterstützt. Benutzeroberfläche, Produktlogik und Datenhaltung wurden gemeinsam betrachtet. Zum realen Betrieb gehören außerdem geschützte Zugriffe, Fehlerbehandlung und kontrollierte Änderungen. AI-Funktionen werden dabei als Teil des gesamten Ablaufs bewertet und dürfen keine medizinische Gewissheit suggerieren.',
  'Die ausführliche Case Study zeigt, wie der begrenzte Produktkern priorisiert wurde, welche technischen und produktseitigen Abhängigkeiten sichtbar wurden und warum ein Live-Produkt fortlaufende Entscheidungen benötigt. Sie nennt keine Nutzerzahlen, Umsätze oder Wirkungsnachweise. Der aktuelle Funktions- und Produktstatus wird getrennt auf der offiziellen Produktwebsite dargestellt.',
  'WeightCoach AI macht damit den Unterschied zwischen einem vorbereiteten Prototyp und einem betriebenen Produkt sichtbar. Ein MVP muss einen vollständigen Kernablauf unter realen Bedingungen abbilden; im laufenden Betrieb kommen Wartbarkeit, Datenzugriff und kontrollierte Releases hinzu. Der Status „live“ beschreibt ausschließlich die Bereitstellung des Produkts und keine wirtschaftliche oder gesundheitliche Wirkung.',
] as const;
const knowledgeGroups: DirectoryGroup[] = [
  { title: 'Product Studio, Discovery und MVP', pages: knowledgeSeoPages.filter((page) => /product-studio|ai-mvp-entwickeln|produktidee-validieren|kosten-eines-ai-mvp/.test(page.path)) },
  { title: 'Architektur und Modellintegration', pages: knowledgeSeoPages.filter((page) => /produkt-architektur|llm-in-produkte|build-vs-buy/.test(page.path)) },
  { title: 'Produktdesign, Tests und Metriken', pages: knowledgeSeoPages.filter((page) => /produkte-testen|human-in-the-loop|produktmetriken|interface-design/.test(page.path)) },
  { title: 'Betrieb und Weiterentwicklung', pages: knowledgeSeoPages.filter((page) => /vom-prototyp|sicher-betreiben|prototypen-im-produktbetrieb/.test(page.path)) },
];

export function App({ initialPathname }: { initialPathname?: string } = {}) {
  const pathname = normalizePath(initialPathname ?? (typeof window === 'undefined' ? '/' : window.location.pathname));
  const legalPage = getLegalPage(pathname);
  const studioPage = getStudioSeoPage(pathname);
  const routeSeo = getRouteSeo(pathname);
  const isCaseStudiesOverview = pathname === '/case-studies';
  const isKnowledgeOverview = pathname === '/wissen';
  usePageMeta(routeSeo ?? notFoundSeo);

  return (
    <div className={studioPaths.has(pathname) ? 'site-shell site-shell--studio' : 'site-shell'}>
      <a className="skip-link" href="#main-content">Zum Inhalt</a>
      <header className="topbar">
        <a className="brand-mark" href="/" aria-label="filzinger.lab Product Studio · Startseite" aria-current={pathname === '/' ? 'page' : undefined}>
          <CubeMark />
          <span className="studio-wordmark"><strong>filzinger<span>.lab</span></strong><span>Product Studio</span></span>
        </a>
        <nav className="nav-links" aria-label="Hauptnavigation">
          {studioNavigation.map(({ href, label }) => (
            <a key={href} href={href} aria-current={normalizePath(href) === pathname ? 'page' : undefined}>{label}</a>
          ))}
        </nav>
      </header>

      {pathname === '/' ? (
        <StudioHome />
      ) : pathname === normalizePath(labs.ai.path) ? (
        <LabPage kind="ai" />
      ) : pathname === normalizePath(labs.physical.path) ? (
        <LabPage kind="physical" />
      ) : pathname === normalizePath(projectsPath) ? (
        <ProjectsPage />
      ) : pathname === businessSimulationPathname ? (
        <BusinessSimulationCasePage />
      ) : pathname === normalizePath(aboutPath) ? (
        <AboutPage />
      ) : legalPage ? (
        <LegalPage page={legalPage} />
      ) : isCaseStudiesOverview ? (
        <DirectoryPage eyebrow="Case Studies" title="Case Studies" intro="Reale Produktarbeit, zentrale Entscheidungen und technische Umsetzung im Überblick." overview={caseStudiesOverview} groups={[{ title: 'Case Studies aus dem AI Lab', pages: [...caseStudyPages, businessSimulationCase] }]} />
      ) : isKnowledgeOverview ? (
        <DirectoryPage eyebrow="Wissen" title="Wissen zu AI-Produkten" intro="Alle bestehenden Artikel zu Produktstrategie, Entwicklung, Design, Tests und Betrieb thematisch geordnet." groups={knowledgeGroups} />
      ) : studioPage ? (
        <StudioSeoPage page={studioPage} />
      ) : (
        <NotFoundPage />
      )}

      <footer className="site-footer">
        <div className="site-footer__brand"><span>© 2026 filzinger.lab</span><span className="site-footer__tagline">{studioName}</span></div>
        <div className="site-footer__groups">
          <nav aria-label="Studio"><span className="site-footer__label">Studio</span>{studioNavigation.map(({ href, label }) => <a href={href} key={href}>{label}</a>)}</nav>
          <nav aria-label="Publikationen und Marken"><span className="site-footer__label">Entdecken</span><a href="/case-studies">Case Studies</a><a href="/wissen">Wissen</a><a href="/product-studio">Digitale Produktarbeit</a><a href="/produkte">Produktübersicht</a><a href="https://filzinger-ai.de/" target="_blank" rel="noopener noreferrer">Filzinger AI Consulting</a><a href="https://weightcoach-ai.de/" target="_blank" rel="noopener noreferrer">WeightCoach AI</a></nav>
          <nav aria-label="Social Media"><span className="site-footer__label">Social</span><a href="https://www.linkedin.com/in/florian-filzinger" target="_blank" rel="noopener noreferrer">LinkedIn</a><a href="https://www.instagram.com/filzinger_ai/" target="_blank" rel="noopener noreferrer" aria-label="Filzinger AI auf Instagram">Instagram</a></nav>
          <nav aria-label="Rechtliches"><span className="site-footer__label">Rechtliches</span><a href="/impressum">Impressum</a><a href="/datenschutz">Datenschutz</a><a href="/nutzungsbedingungen">Nutzungsbedingungen</a><a href={`mailto:${contactEmail}`}>Kontakt</a></nav>
        </div>
      </footer>
    </div>
  );
}

type LegalPageKey = 'impressum' | 'datenschutz' | 'nutzungsbedingungen';

const legalContent: Record<LegalPageKey, { label: string; title: ReactNode; intro: string; sections: Array<{ title: string; body: ReactNode }> }> = {
  impressum: {
    label: 'Rechtliche Angaben',
    title: 'Impressum',
    intro: 'Angaben gemäß § 5 DDG für filzinger.lab.',
    sections: [
      {
        title: 'Verantwortlich',
        body: (
          <>
            <p>Florian Filzinger</p>
            <p>Judenberg 12</p>
            <p>89420 Höchstädt</p>
          </>
        ),
      },
      {
        title: 'Kontakt',
        body: (
          <>
            <p>
              E-Mail: <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
            </p>
            <p>Telefon: 015172495440</p>
          </>
        ),
      },
      {
        title: 'Hosting',
        body: <p>Diese Website wird über Cloudflare Pages bereitgestellt.</p>,
      },
      {
        title: 'Hinweis zum Angebot',
        body: <p>filzinger.lab ist eine Website für ein unabhängiges Entwicklungsstudio für digitale und physische Produkte. Die Seite stellt keine medizinische, rechtliche oder finanzielle Beratung bereit.</p>,
      },
    ],
  },
  datenschutz: {
    label: 'Datenschutz',
    title: 'Datenschutzerklärung',
    intro: 'Informationen zur Verarbeitung personenbezogener Daten auf filzinger.lab.',
    sections: [
      {
        title: 'Verantwortlicher und Kontakt',
        body: (
          <>
            <p>Verantwortlich für die Datenverarbeitung ist Florian Filzinger, Judenberg 12, 89420 Höchstädt, Deutschland.</p>
            <p>
              Kontakt: <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
            </p>
            <p>filzinger.lab kann sich im Rahmen der Weiterentwicklung ändern. Diese Datenschutzinformationen werden bei wesentlichen Änderungen aktualisiert.</p>
          </>
        ),
      },
      {
        title: 'Art und Zweck der Verarbeitung',
        body: (
          <>
            <p>Beim Aufruf der Website können technisch notwendige Daten wie IP-Adresse, Zeitpunkt des Zugriffs, Browserinformationen und angeforderte Ressourcen verarbeitet werden, um die Website auszuliefern und zu sichern.</p>
            <p>Das bloße Anklicken eines E-Mail-Links öffnet lediglich das lokal konfigurierte E-Mail-Programm. Dabei wird noch keine Nachricht an filzinger.lab übermittelt.</p>
            <p>Erst wenn Besucherinnen und Besucher tatsächlich eine E-Mail senden, werden die darin enthaltenen Angaben verarbeitet, um die Anfrage zu beantworten. Dazu gehören insbesondere E-Mail-Adresse, Inhalt der Nachricht und technische Versandinformationen.</p>
            <p>Die veröffentlichte Empfängeradresse ist ein Gmail-Postfach. Google ist dadurch beim Empfang und der Verarbeitung tatsächlich versandter Nachrichten als E-Mail-Dienstleister beteiligt.</p>
          </>
        ),
      },
      {
        title: 'Hosting und technische Bereitstellung',
        body: <p>Die Website wird über Cloudflare Pages bereitgestellt. Cloudflare verarbeitet bei der Auslieferung technische Daten wie IP-Adresse, Zeitpunkt und angeforderte Ressource für Bereitstellung, Sicherheit und Fehleranalyse. Je nach technischer Verarbeitung durch Cloudflare oder den E-Mail-Dienst können Daten auch außerhalb des Europäischen Wirtschaftsraums verarbeitet werden.</p>,
      },
      {
        title: 'Cookies, Tracking und lokale Speicherung',
        body: <p>filzinger.lab verwendet derzeit kein Werbe-, Analyse- oder Tracking-Cookie. Es findet derzeit kein Tracking zu Werbe- oder Marketingzwecken statt.</p>,
      },
      {
        title: 'Rechtsgrundlagen und Speicherdauer',
        body: (
          <>
            <p>Für die Bereitstellung und Sicherheit der Website und für allgemeine Anfragen stützen wir uns auf unser berechtigtes Interesse an Betrieb und Kommunikation nach Art. 6 Abs. 1 lit. f DSGVO. Geht es um die Anbahnung oder Durchführung eines Vertrags mit Ihnen, ist Art. 6 Abs. 1 lit. b DSGVO einschlägig.</p>
            <p>Anfrage-E-Mails werden nur so lange aufbewahrt, wie die Bearbeitung der Anfrage, ein daraus entstehendes Vertragsverhältnis oder gesetzliche Aufbewahrungspflichten dies erfordern. Hosting-Protokolle dienen der technischen Bereitstellung und Fehler- und Sicherheitsanalyse. Ihre Aufbewahrung richtet sich nach den dafür eingesetzten Cloudflare-Diensten und Einstellungen.</p>
          </>
        ),
      },
      {
        title: 'Rechte der betroffenen Personen',
        body: (
          <>
            <p>Betroffene Personen haben nach der DSGVO insbesondere Rechte auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch.</p>
            <p>
              Zur Ausübung dieser Rechte genügt eine E-Mail an <a href={`mailto:${contactEmail}`}>{contactEmail}</a>. Betroffene Personen haben außerdem das Recht, sich bei einer Datenschutzaufsichtsbehörde zu beschweren.
            </p>
          </>
        ),
      },
    ],
  },
  nutzungsbedingungen: {
    label: 'Nutzung',
    title: 'Nutzungs­bedingungen',
    intro: 'Hinweise zur Nutzung von filzinger.lab.',
    sections: [
      {
        title: 'Zweck der Website',
        body: <p>filzinger.lab informiert über ein unabhängiges Entwicklungsstudio für digitale und physische Produkte, Produktlinien, Arbeitsweise und Kontaktmöglichkeiten.</p>,
      },
      {
        title: 'Keine fachliche Beratung',
        body: <p>Die Inhalte dieser Website dienen der allgemeinen Information. Sie stellen keine medizinische, rechtliche, finanzielle oder sonstige fachliche Beratung dar.</p>,
      },
      {
        title: 'AI- und Produktinformationen',
        body: <p>Beschreibungen von Produkten, Automatisierungen und digitalen Systemen können sich im Rahmen der Weiterentwicklung ändern. Es besteht kein Anspruch auf bestimmte Funktionen, Verfügbarkeit oder dauerhafte Bereitstellung einzelner Angebote.</p>,
      },
      {
        title: 'Verfügbarkeit',
        body: <p>filzinger.lab wird als Online-Angebot bereitgestellt. Es besteht kein Anspruch auf permanente Verfügbarkeit oder unterbrechungsfreien Betrieb.</p>,
      },
      {
        title: 'Haftung',
        body: <p>Die Haftung wird nur im gesetzlich zulässigen Umfang beschränkt. Für externe Links sind die jeweiligen Betreiber verantwortlich.</p>,
      },
      {
        title: 'Datenschutz und Anbieterangaben',
        body: (
          <p>
            Informationen zur Verarbeitung personenbezogener Daten stehen in der <a href="/datenschutz">Datenschutzerklärung</a>. Anbieterangaben befinden sich im <a href="/impressum">Impressum</a>.
          </p>
        ),
      },
    ],
  },
};

function usePageMeta(meta: RouteSeo) {
  useEffect(() => {
    const url = `${siteUrl}${meta.path}`;

    document.title = meta.title;
    setMetaContent('meta[name="description"]', meta.description);
    setMetaContent('meta[name="robots"]', meta.indexable ? 'index,follow' : 'noindex,follow');
    setMetaContent('link[rel="canonical"]', url, 'href');
    setMetaContent('meta[property="og:url"]', url);
    setMetaContent('meta[property="og:title"]', meta.title);
    setMetaContent('meta[property="og:description"]', meta.description);
    setMetaContent('meta[name="twitter:title"]', meta.title);
    setMetaContent('meta[name="twitter:description"]', meta.description);
    const script = document.querySelector<HTMLScriptElement>('script[type="application/ld+json"]');
    if (script) script.text = JSON.stringify(meta.jsonLd);
  }, [meta]);
}

function setMetaContent(selector: string, value: string, attribute = 'content') {
  document.querySelector(selector)?.setAttribute(attribute, value);
}

function getLegalPage(pathname: string): LegalPageKey | null {
  const cleanPath = pathname.replace(/\/$/, '');
  if (cleanPath === '/impressum') return 'impressum';
  if (cleanPath === '/datenschutz') return 'datenschutz';
  if (cleanPath === '/nutzungsbedingungen') return 'nutzungsbedingungen';
  return null;
}

function LegalPage({ page }: { page: LegalPageKey }) {
  const content = legalContent[page];

  return (
    <main className="legal-main" id="main-content" tabIndex={-1}>
      <section className="legal-page">
        <a className="legal-back" href="/">filzinger.lab</a>
        <header className="legal-hero">
          <p className="eyebrow">{content.label}</p>
          <h1>{content.title}</h1>
          <p>{content.intro}</p>
        </header>
        <div className="legal-sections">
          {content.sections.map((section) => (
            <section className="legal-card" key={section.title}>
              <h2>{section.title}</h2>
              <div>{section.body}</div>
            </section>
          ))}
        </div>
      </section>
    </main>
  );
}

function NotFoundPage() {
  return (
    <main className="legal-main" id="main-content" tabIndex={-1}>
      <section className="legal-page">
        <a className="legal-back" href="/">filzinger.lab</a>
        <header className="legal-hero">
          <p className="eyebrow">404</p>
          <h1>Seite nicht gefunden</h1>
          <p>Die angeforderte Seite wurde nicht gefunden.</p>
        </header>
      </section>
    </main>
  );
}
