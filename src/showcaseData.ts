import type { ProjectImage } from './studioContent';

export type Showcase = {
  path: string;
  name: string;
  discipline: string;
  status: 'Passform-Prototyp' | 'Gefertigtes Einzelstück';
  description: string;
  intro: string;
  cover?: ProjectImage;
  gallery?: readonly ProjectImage[];
  sections: readonly { title: string; paragraphs: readonly string[] }[];
  credits: readonly {
    component: string;
    detail: string;
    source?: { label: string; url: string };
    license?: string;
  }[];
  mediaNote?: string;
};

export const showcases: readonly Showcase[] = [
  {
    path: '/3d-lab/hexa-noon/',
    name: 'Hexa Noon',
    discipline: 'Additive Manufacturing & Lighting Design',
    status: 'Passform-Prototyp',
    description: 'Sechseckiger Schirm für einen vorhandenen LED-Deckenspot. Das Showcase zeigt CAD-Modell, Lichtgestaltung und das zweiteilige Montagekonzept.',
    intro: 'Hexa Noon ist ein geometrischer Schirm für einen vorhandenen LED-Deckenspot. Die Herausforderung liegt in der Verbindung zweier Aufgaben: Der Schirm soll ein Licht- und Schattenmuster erzeugen und mechanisch zum bestehenden Spot passen.',
    cover: {
      src: '/studio/hexa-noon-montage.webp',
      alt: 'CAD-Ansicht eines sechseckigen Schirms mit rautenförmigen Ausschnitten und separatem Montagering',
      width: 960,
      height: 840,
      caption: 'CAD-Montageansicht aus der Projektdokumentation',
    },
    gallery: [{
      src: '/studio/hexa-noon-schirm.webp',
      alt: 'CAD-Ansicht des Schirms in Druckausrichtung mit nach oben gerichteter weiter Öffnung',
      width: 960,
      height: 840,
      caption: 'CAD-Ansicht des Schirms in Druckausrichtung',
    }],
    sections: [
      {
        title: 'Form und Licht',
        paragraphs: [
          'Sechs leicht geneigte Flächen bilden den Schirm. Die rautenförmigen, spitz zulaufenden Öffnungen ergeben ein wiederkehrendes Muster. Wie deutlich es sich im Raum abzeichnet, hängt vom vorhandenen Spot und seiner Lichtverteilung ab.',
        ],
      },
      {
        title: 'Modellanpassung und Montage',
        paragraphs: [
          'Die parametrische Konstruktion ist auf die Blende eines vorhandenen Spots mit 90 mm Nenndurchmesser ausgelegt. Schirm und Deckenring sind getrennte Teile. Der Ring übernimmt die Befestigung, während sich der Schirm von unten daran ansetzen lässt.',
        ],
      },
      {
        title: 'Material und Fertigungsstand',
        paragraphs: [
          'Beide Bauteile sind für den 3D-Druck vorbereitet. Die Projektdokumentation sieht PLA für erste Passform- und Lichtversuche und PETG als Ausgangspunkt für weitere Materialversuche vor.',
          'Dokumentiert ist ein Passformprototyp. Die Konstruktion ist keine geprüfte Leuchte. Die thermische Eignung, sichere Montage und der dauerhafte Betrieb sind nicht nachgewiesen.',
        ],
      },
    ],
    credits: [
      { component: 'Projektkonstruktion', detail: 'Parametrisches OpenSCAD-Modell für Schirm, Ausschnittmuster und separaten Deckenring.' },
      { component: 'Modellanpassung', detail: 'Die Geometrie wurde an die Blende des vorhandenen Spots angepasst. Eine externe Modellvorlage ist in den Projektunterlagen nicht ausgewiesen.' },
      { component: 'Fertigung', detail: 'Vorbereitung der beiden Druckteile und Dokumentation von Druckausrichtung und Montagekonzept.' },
      { component: 'Modelllizenz', detail: 'Für das Projektmodell ist keine Veröffentlichungslizenz dokumentiert.' },
    ],
    mediaNote: 'Die Abbildungen zeigen den CAD-Stand. Originalfotos von Fertigung, Montage und Lichtwirkung sind noch nicht zugeordnet.',
  },
  {
    path: '/3d-lab/tradition-meets-technology/',
    name: 'Tradition meets Technology',
    discipline: 'Traditional Craftsmanship & Additive Manufacturing',
    status: 'Gefertigtes Einzelstück',
    description: 'Individuell gefertigte Weihnachtskrippe aus Holz- und Modellbau, 3D-Druck, gestalteter Landschaft und integrierter Beleuchtung.',
    intro: 'Diese Weihnachtskrippe verbindet klassischen Holz- und Modellbau mit additiver Fertigung. Landschaft, gedruckte Details und integrierte Beleuchtung sind gemeinsam auf die räumliche Szene abgestimmt.',
    sections: [
      {
        title: 'Holzbau und Landschaft',
        paragraphs: [
          'Das Holz- und Modellbauensemble bildet den Rahmen der Krippenszene. Die Landschaftsgestaltung verbindet die handgebauten Teile mit Figuren und Details zu einer zusammenhängenden Szenerie.',
        ],
      },
      {
        title: 'Additive Fertigung',
        paragraphs: [
          'Der 3D-Druck ergänzt den handwerklichen Aufbau um kleinteilige Elemente. Bei einem solchen Einzelstück sind Figurenauswahl, Proportionen und Platzierung Teil der Gestaltung der gesamten Szene.',
        ],
      },
      {
        title: 'Beleuchtung im Ensemble',
        paragraphs: [
          'Die Beleuchtung ist in den Aufbau integriert. Sie ist Teil der Szenengestaltung und macht die räumliche Anordnung von Modellbau und Landschaft sichtbar.',
        ],
      },
    ],
    credits: [
      { component: 'Eigenleistung am Gesamtaufbau', detail: 'Holz- und Modellbau, Landschaftsgestaltung, Zusammenbau und Integration der Beleuchtung.' },
      { component: 'Additive Fertigung und Modellanpassungen', detail: 'Der 3D-Druck ist Teil der Fertigung. Welche Einzelmodelle für die fertige Szene verändert wurden, ist nicht dokumentiert.' },
      { component: 'Externe Modelle und Lizenzen', detail: 'Die vorhandenen Modellarchive lassen sich den tatsächlich eingesetzten Figuren noch nicht sicher zuordnen. Quellen, Urheberschaft und Lizenzen sind daher offen.' },
    ],
    mediaNote: 'Originalfotos der fertigen Krippe und ihrer Details liegen für dieses Showcase noch nicht eindeutig zugeordnet vor.',
  },
];
