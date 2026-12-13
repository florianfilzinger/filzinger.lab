import type { ProjectImage } from './studioContent';
import type { StudioSeoPage } from './studioSeoData';

type PortfolioItem = { title: string; detail: string };
type PortfolioSection = StudioSeoPage['sections'][number] & {
  flow?: readonly PortfolioItem[];
  stack?: readonly PortfolioItem[];
  image?: ProjectImage;
  metricGroups?: readonly { title: string; values: readonly { label: string; value: string }[] }[];
};

export type PortfolioCaseStudy = Omit<StudioSeoPage, 'sections'> & {
  discipline: string;
  displayHeadline?: string;
  cover?: ProjectImage;
  workflow?: { intake: PortfolioItem; branches: readonly PortfolioItem[] };
  sections: readonly PortfolioSection[];
};

export const pausenverkaufCaseStudy = {
  path: '/case-studies/pausenverkauf',
  title: 'Pausenverkaufs-App – Digital Process Optimization | filzinger.lab',
  description: 'Implementierte Vorbestell- und Guthaben-App für den schulischen Pausenverkauf. Die Case Study zeigt Bestellablauf, Ausgabe und Einkaufsplanung.',
  schemaType: 'Article',
  eyebrow: 'AI Lab · Implementierte Anwendung',
  headline: 'Pausenverkaufs-App',
  discipline: 'Digital Process Optimization & Application Development',
  intro: 'Die Schülerfirma braucht Bestellmengen für den Einkauf. Am Stand zählt die schnelle Zuordnung. Die App verbindet beide Aufgaben über den Verkaufstag und trennt Vorbestellung, Kasse und Ausgabe.',
  cover: {
    src: '/studio/pausenverkauf-bestellung.webp',
    alt: 'Bestellansicht mit Verkaufstag, Produktkarten und einem Pausenbrot im Warenkorb. Die Vorschau zeigt aktuelles und verbleibendes Guthaben.',
    width: 976,
    height: 846,
    caption: 'Bestellansicht der lokalen Anwendung mit synthetischen Testdaten',
  },
  ctaTitle: 'Einen Arbeitsablauf digitalisieren',
  ctaText: 'Welche Informationen müssen von der Bestellung bis zur Ausgabe verlässlich übergeben werden? Diese Frage steht am Anfang eines ähnlichen Projekts.',
  subject: 'Anfrage zur Digitalisierung eines Arbeitsablaufs',
  ctaLabel: 'Projekt besprechen',
  sections: [
    {
      title: 'Vom Sortiment bis zur Ausgabe',
      paragraphs: [
        'Der Bestellschluss schafft einen festen Stand für den Einkauf. An der Ausgabe verbindet eine Abholnummer die vorbereitete Bestellung mit der Abholung.',
      ],
      flow: [
        { title: 'Vorbestellen', detail: 'Verkaufstag wählen, Warenkorb und Guthaben prüfen.' },
        { title: 'Einkauf planen', detail: 'Bestellmengen je Artikel und Verkaufstag zusammenfassen.' },
        { title: 'Bestellung ausgeben', detail: 'Vorgang in der Tagesliste oder per Abholnummer finden und als abgeholt markieren.' },
        { title: 'Tag abschließen', detail: 'Ausgegebene, offene und stornierte Bestellungen getrennt auswerten.' },
      ],
      image: {
        src: '/studio/pausenverkauf-abholung.webp',
        alt: 'Bestellverlauf mit einer bestätigten Bestellung, Abholnummer und Stornofrist.',
        width: 976,
        height: 606,
        caption: 'Bestellverlauf und Abholnummer mit synthetischen Testdaten',
      },
    },
    {
      title: 'Systemarchitektur',
      paragraphs: [
        'Die Schule richtet Schülerzugänge ohne private E-Mail-Adresse ein. Rollen trennen Bestellung, Ausgabe, Kasse und Verwaltung. Die Kassenansicht bucht Bareinzahlungen auf das Guthaben und hält Korrekturen nachvollziehbar.',
      ],
      stack: [
        { title: 'React · TypeScript · Vite', detail: 'Weboberfläche für die vier Rollen.' },
        { title: 'Supabase', detail: 'Anmeldung und rollenabhängiger Zugriff.' },
        { title: 'PostgreSQL', detail: 'Verbindliche Preisprüfung, Bestellungen und Guthabenbuchungen.' },
      ],
    },
    {
      title: 'Eigenleistung und Ergebnis',
      paragraphs: [
        'Die Umsetzung spannt den digitalen Ablauf vom Katalog bis zum Tagesabschluss. Das Repository enthält automatisierte Prüfungen für Bestellung, Ausgabe, Guthaben und Rollentrennung. Die Anwendung liefert eine Grundlage für Einkaufsplanung und Nachbereitung. Umfang des Schulbetriebs, Wartezeiten und Einsparungen sind hier nicht belegt.',
      ],
    },
  ],
} as const satisfies PortfolioCaseStudy;

export const talmannCaseStudy = {
  path: '/case-studies/talmann-unternehmensautomatisierung',
  title: 'Talmann Prozessautomatisierung – Case Study | filzinger.lab',
  description: 'Simulationsbasiertes Praxisprojekt zur Prozessautomatisierung mit n8n und KI. Die Case Study trennt Testergebnisse und wirtschaftliche Modellrechnung.',
  schemaType: 'Article',
  eyebrow: 'AI Lab · Simulationsbasiertes Praxisprojekt',
  headline: 'Talmann Prozessautomatisierung',
  displayHeadline: 'Talmann Prozess\u00adautomatisierung',
  discipline: 'AI Agent & Process Automation',
  intro: 'Für einen fiktiven Antriebstechnikhersteller entwickelte das Projektteam einen gemeinsamen Eingang für Anfragen. Ein KI-gestützter Router ordnet Vorgänge den Abläufen für Kundenservice, Qualität und Vertrieb zu.',
  workflow: {
    intake: { title: 'Zentraler Eingang', detail: 'Gemini klassifiziert Anfragen. n8n leitet sie an den zuständigen Fachablauf weiter.' },
    branches: [
      { title: 'Service', detail: 'Auftragsstand abrufen und Antwortentwurf vorbereiten.' },
      { title: 'Qualität', detail: 'Reklamation erfassen und Kennzahlen prüfen.' },
      { title: 'Vertrieb', detail: 'Lead erfassen und nach Auftragswert priorisieren.' },
    ],
  },
  ctaTitle: 'Prozess gemeinsam prüfen',
  ctaText: 'Ausgangspunkt sind die wiederkehrenden Vorgänge, ihre Datenquellen und die Entscheidungen, die Mitarbeitende weiterhin übernehmen.',
  subject: 'Anfrage zur Analyse eines Automatisierungsvorhabens',
  ctaLabel: 'Projekt besprechen',
  sections: [
    {
      title: 'Aufgabe und Entscheidung',
      paragraphs: [
        'Das fiktive Szenario setzt 320 Kundenanfragen pro Woche und 62 % Standardfälle an. Die Fachbereiche brauchen unterschiedliche Daten und Regeln. Deshalb trennt die Architektur die zentrale Zuordnung von den Fachabläufen. Unklare Vorgänge und Kundenantworten bleiben bei Mitarbeitenden.',
      ],
    },
    {
      title: 'Technologie und Schnittstellen',
      paragraphs: [
        'Eine direkte API-Anbindung versorgt den Prototyp mit simulierten Geschäftsdaten. MCP bleibt eine mögliche Erweiterung für den Zugriff von Agenten auf Fachwerkzeuge. Eine Umsetzung ist in den Projektexporten nicht belegt.',
      ],
      stack: [
        { title: 'n8n', detail: 'Orchestrierung und Anbindung der Fachabläufe.' },
        { title: 'Gemini', detail: 'Textklassifikation und Antwortentwürfe.' },
        { title: 'REST-Mock-API', detail: 'Simulierte Auftrags- und Geschäftsdaten.' },
        { title: 'Neon PostgreSQL · Resend', detail: 'Vorgangsdaten und interne Testbenachrichtigungen.' },
      ],
    },
    {
      title: 'Eigenleistung und Teststand',
      paragraphs: [
        'Mein Beitrag lag in der Zuordnung eingehender Anfragen und der Verbindung der Fachabläufe. Ich wirkte an der technischen Erprobung und Modellrechnung mit. Die Fachabläufe entstanden im Team.',
        'Ausgewählte Testläufe dokumentieren Weiterleitung, Auftragsabfragen, Lead-Erfassung, Datenbankeinträge, Testbenachrichtigungen und Qualitätsalarme. Produktivbetrieb und repräsentative Zuordnungsqualität sind nicht nachgewiesen.',
      ],
    },
    {
      title: 'Modellrechnung',
      paragraphs: [
        'Das Modell setzt 30 % weniger Bearbeitungszeit für Standardfälle und 10 % geringere Fehlerkosten an. Im Basisszenario kommen drei zusätzliche Aufträge pro Jahr hinzu. Es unterstellt gleichmäßigen Nutzen ab dem ersten Monat. Die Werte sind Prognosen für das Fallszenario. Kundeneinsparungen wurden nicht gemessen.',
      ],
      metricGroups: [
        { title: 'Basisszenario', values: [
          { label: 'Modellnutzen pro Jahr', value: '39.541 €' },
          { label: 'Kosten im ersten Jahr', value: '24.000 €' },
          { label: 'ROI im ersten Jahr', value: '64,8 %' },
          { label: 'Amortisation', value: '6,4 Monate' },
        ] },
        { title: 'Ohne zusätzliche Aufträge', values: [
          { label: 'Modellnutzen pro Jahr', value: '26.041 €' },
          { label: 'ROI im ersten Jahr', value: '8,5 %' },
          { label: 'Amortisation', value: '10,8 Monate' },
        ] },
      ],
    },
  ],
} as const satisfies PortfolioCaseStudy;

export const portfolioCaseStudies: readonly PortfolioCaseStudy[] = [pausenverkaufCaseStudy, talmannCaseStudy];
