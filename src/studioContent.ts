import { pausenverkaufCaseStudy, talmannCaseStudy } from './portfolioCaseStudies';
import { showcases } from './showcaseData';

export const studioName = 'Filzinger Product Studio';
export const studioDescription = 'Unabhängiges Entwicklungsstudio für KI, Software und physische Produkte. Mit AI Lab und 3D Lab unter einem Dach.';
export const contactEmail = 'filzinger.lab@gmail.com';

export const labs = {
  ai: {
    path: '/ai-lab/',
    name: 'AI Lab',
    discipline: 'Digitale Produktentwicklung',
    teaser: 'Eigene KI-Anwendungen und Software für konkrete Arbeitsabläufe.',
    headline: ['Intelligente Systeme.', 'Digitale Produkte.'],
    description: 'Das AI Lab entwickelt eigene digitale Produkte und KI-Anwendungen. Software Engineering verbindet Daten, Modelle und Oberflächen zu Anwendungen für konkrete Arbeitsabläufe.',
    topics: ['KI-Anwendungen', 'Software & SaaS', 'Agentensysteme', 'Intelligente Automatisierung', 'Experimentelle Technologien'],
  },
  physical: {
    path: '/3d-lab/',
    name: '3D Lab',
    discipline: 'Physische Produktentwicklung',
    teaser: 'Eigene Produkte vom parametrischen Entwurf bis zum geprüften Prototyp.',
    headline: ['Von der Idee zur Realität.'],
    description: 'Das 3D Lab entwickelt eigene physische Produkte. Parametrisches CAD und additive Fertigung machen Form, Passung und Material am Prototyp überprüfbar.',
    topics: ['Parametrisches CAD', 'KI-gestützte 3D-Modellierung', 'Funktionales Produktdesign', 'Rapid Prototyping', 'Materialexperimente', 'Additive Fertigung', 'Robotik & Hardware'],
  },
} as const;

export const projectsPath = '/projekte/';
export const aboutPath = '/studio/';
export const businessSimulationCase = {
  path: '/case-studies/business-simulation-lab/',
  title: 'Business Simulation Lab – Executive Intelligence',
  headline: 'Business Simulation Lab',
  seoTitle: 'Business Simulation Lab | AI Solutions Architecture',
  description: 'Fallstudie eines KI-gestützten Management-Reportings: Unternehmenssimulation, betriebswirtschaftliche Risikoanalyse, kontrollierte KI und nachvollziehbare Versandprozesse.',
  status: 'Getesteter Demonstrator',
  date: '2026-12',
} as const;

export const studioPages = [
  { path: labs.ai.path, name: labs.ai.name, title: 'AI Lab – KI-Anwendungen und Software', description: labs.ai.description },
  { path: labs.physical.path, name: labs.physical.name, title: '3D Lab – CAD und physische Produktentwicklung', description: labs.physical.description },
  { path: projectsPath, name: 'Projekte', title: 'Projekte aus AI Lab und 3D Lab', description: 'Case Studies zu Software und Prozessautomatisierung sowie Project Showcases zu Gestaltung und additiver Fertigung im Filzinger Product Studio.' },
  { path: aboutPath, name: 'Über das Studio', title: 'Über das Studio', description: 'Florian Filzinger verbindet Produktstrategie, Software Engineering und physische Produktentwicklung in einem unabhängigen Studio.' },
  ...showcases.map(({ path, name, discipline, description }) => ({ path, name, title: `${name} – ${discipline}`, description })),
];

type ProjectStatus = 'Konzept' | 'Prototyp' | 'In Entwicklung' | 'Veröffentlicht' | 'Getesteter Demonstrator' | 'Implementierte Anwendung' | 'Simulationsbasiertes Praxisprojekt' | 'Passform-Prototyp' | 'Gefertigtes Einzelstück';
export type ProjectImage = { src: string; alt: string; width: number; height: number; caption?: string };
export type Project = {
  name: string;
  summary: string;
  status: ProjectStatus;
  problem?: string;
  approach?: string;
  stack?: readonly string[];
  images?: readonly ProjectImage[];
  preview?: 'business-simulation-report';
  details?: string;
  caseStudy?: string;
  showcase?: string;
  github?: string;
  live?: string;
  demo?: string;
  material?: string;
  construction?: string;
  makerWorld?: string;
  download?: string;
};

export const aiProjects: readonly Project[] = [
  {
    name: businessSimulationCase.headline,
    summary: 'Management-Reporting mit synthetischen Geschäftsdaten, betriebswirtschaftlicher Analyse und kontrollierter KI-Priorisierung für Vertrieb, Lager, Qualität und Finanzen.',
    status: businessSimulationCase.status,
    preview: 'business-simulation-report',
    caseStudy: businessSimulationCase.path,
  },
  {
    name: 'WeightCoach AI',
    summary: 'Eine Anwendung zur persönlichen Dokumentation von Gewichtsverlauf, Mahlzeiten und Routinen.',
    status: 'Veröffentlicht',
    problem: 'Verstreute Einträge erschweren einen zusammenhängenden Rückblick.',
    approach: 'Drei zusammengehörige Bereiche lassen sich in einem gemeinsamen Verlauf dokumentieren.',
    images: [{
      src: '/studio/weightcoach-ai-dark.webp',
      alt: 'Dashboard-Beispiel mit einem Diagramm zum Gewichtsverlauf',
      width: 760,
      height: 480,
      caption: 'Feature-Vorschau mit Beispieldaten',
    }],
    details: '/produkte/weightcoach-ai',
    caseStudy: '/case-studies/weightcoach-ai',
    live: 'https://weightcoach-ai.de/',
  },
  {
    name: pausenverkaufCaseStudy.headline,
    summary: pausenverkaufCaseStudy.description,
    status: 'Implementierte Anwendung',
    caseStudy: `${pausenverkaufCaseStudy.path}/`,
    images: [pausenverkaufCaseStudy.cover],
  },
  {
    name: talmannCaseStudy.headline,
    summary: talmannCaseStudy.description,
    status: 'Simulationsbasiertes Praxisprojekt',
    caseStudy: `${talmannCaseStudy.path}/`,
  },
  {
    name: 'Fußball Training AI',
    summary: 'Eine Anwendung zur Planung von Fußballtraining und zur Dokumentation der Entwicklung.',
    status: 'In Entwicklung',
    approach: 'Übungen und Trainingseinheiten werden gemeinsam strukturiert, damit die Planung über mehrere Einheiten hinweg nachvollziehbar bleibt.',
  },
];

export const physicalProjects: readonly Project[] = showcases.map(({ name, description, status, path, cover }) => ({
  name,
  summary: description,
  status,
  showcase: path,
  images: cover ? [cover] : undefined,
}));
export const makerWorldProfile: { url?: string } = {};

export const physicalProcess = [
  ['Idee', 'Anwendungsfall und Anforderungen festhalten.'],
  ['Konstruktion', 'Geometrie, Maße und Schnittstellen modellieren.'],
  ['Prototyp', 'Eine erste Variante fertigen und zusammenbauen.'],
  ['Validierung', 'Passung, Handhabung und Belastung am vorgesehenen Einsatz prüfen.'],
  ['Iteration', 'Messwerte und Beobachtungen in den nächsten Entwurf übernehmen.'],
  ['Produkt', 'Die erprobte Ausführung und ihre Fertigung dokumentieren.'],
] as const;
