import type { ProjectImage } from './studioContent';

export type Showcase = {
  path: string;
  name: string;
  discipline: string;
  status: 'Passform-Prototyp' | 'Gefertigtes Einzelstück';
  description: string;
  intro: string;
  cover?: ProjectImage;
  coverWide?: boolean;
  gallery?: readonly ProjectImage[];
  sections: readonly { title: string; paragraphs: readonly string[] }[];
  credits: readonly {
    component: string;
    detail: string;
    source?: { label: string; url: string };
    license?: string;
  }[];
};

export const showcases: readonly Showcase[] = [
  {
    path: '/3d-lab/hexa-noon/',
    name: 'Hexa Noon',
    discipline: 'Additive Manufacturing & Lighting Design',
    status: 'Passform-Prototyp',
    description: 'Sechseckiger Schirm für einen vorhandenen LED-Deckenspot. Das Showcase zeigt CAD-Modell, Lichtgestaltung und das zweiteilige Montagekonzept.',
    intro: 'Ein sechseckiger Schirm mit Rautenmuster für einen vorhandenen LED-Deckenspot. Schirm und Montagering sind getrennt gefertigt, damit sich die Geometrie an den bestehenden Spot anpassen lässt.',
    cover: {
      src: '/studio/hexa-noon-prototyp.webp',
      alt: 'Schwarzer sechseckiger Schirm mit Rautenöffnungen und separat danebenliegendem Montagering.',
      width: 1360,
      height: 1022,
      caption: 'Gedruckter Schirm und separater Montagering',
    },
    gallery: [
      {
        src: '/studio/hexa-noon-lichtwirkung.webp',
        alt: 'Warme Lichtmuster um sechs Deckenspots mit geometrischen Schirmen in einem Wohnzimmer.',
        width: 1440,
        height: 1071,
        caption: 'Lichtwirkung im Raum',
      },
      {
        src: '/studio/hexa-noon-montage.webp',
        alt: 'CAD-Ansicht von Schirm und Montagering in Montageposition.',
        width: 960,
        height: 840,
        caption: 'Technische Dokumentation: CAD-Montageansicht',
      },
      {
        src: '/studio/hexa-noon-schirm.webp',
        alt: 'CAD-Ansicht des Schirms in Druckausrichtung mit der weiten Öffnung nach oben.',
        width: 960,
        height: 840,
        caption: 'Technische Dokumentation: Druckausrichtung',
      },
    ],
    sections: [
      {
        title: 'Form und Licht',
        paragraphs: [
          'Sechs geneigte Flächen tragen versetzte Rauten. Die Öffnungen geben das Lichtmuster vor. Wie scharf es sich abzeichnet, hängt von der Lichtverteilung des Spots ab.',
        ],
      },
      {
        title: 'Modellanpassung und Montage',
        paragraphs: [
          'Das parametrische Modell ist auf eine Spotblende mit 90 mm Nenndurchmesser ausgelegt. Der Deckenring übernimmt die Befestigung. Der Schirm lässt sich von unten daran ansetzen.',
        ],
      },
      {
        title: 'Material und Fertigungsstand',
        paragraphs: [
          'Die Unterlagen sehen PLA für erste Passform- und Lichtversuche und PETG für weitere Materialversuche vor. Thermische Eignung und sichere Dauermontage sind für den Prototyp nicht nachgewiesen.',
        ],
      },
    ],
    credits: [
      { component: 'Konstruktion und Fertigung', detail: 'Projektmodell in OpenSCAD, Anpassung an die Spotblende und additive Fertigung von Schirm und Ring.' },
      { component: 'Modellquelle und Lizenz', detail: 'Die Projektunterlagen weisen keine externe Modellvorlage und keine Veröffentlichungslizenz aus.' },
    ],
  },
  {
    path: '/3d-lab/tradition-meets-technology/',
    name: 'Tradition meets Technology',
    discipline: 'Traditional Craftsmanship & Additive Manufacturing',
    status: 'Gefertigtes Einzelstück',
    description: 'Individuell gefertigte Weihnachtskrippe aus Holz- und Modellbau, 3D-Druck, gestalteter Landschaft und integrierter Beleuchtung.',
    intro: 'Eine individuell gefertigte Weihnachtskrippe aus Holz- und Modellbau. Additiv gefertigte Details ergänzen die handgestaltete Landschaft. Die integrierte Beleuchtung betont die Szene im Stall.',
    coverWide: true,
    cover: {
      src: '/studio/tradition-meets-technology.webp',
      alt: 'Beleuchtete Holzkrippe mit hellem Innenraum, Figuren und Tieren auf einer begrünten Landschaft.',
      width: 1600,
      height: 1210,
      caption: 'Gesamtansicht der Weihnachtskrippe bei eingeschalteter Beleuchtung',
    },
    sections: [
      {
        title: 'Holzbau und Landschaft',
        paragraphs: [
          'Das Holzgebäude rahmt die Szene. Die gestaltete Landschaft verbindet Stall, Figuren und Tiere auf einer gemeinsamen Grundfläche.',
        ],
      },
      {
        title: 'Additive Fertigung',
        paragraphs: [
          'Der 3D-Druck ergänzt den Holzbau um kleinteilige Elemente. Ihre Größen und Positionen orientieren sich an der Gesamtszene.',
        ],
      },
      {
        title: 'Beleuchtung im Ensemble',
        paragraphs: [
          'Die Beleuchtung setzt den Innenraum vom Vorplatz ab. Figuren und Landschaft bleiben Teil derselben Szene.',
        ],
      },
    ],
    credits: [
      { component: 'Eigenleistung', detail: 'Holz- und Modellbau, Landschaftsgestaltung, 3D-Druck, Zusammenbau und Integration der Beleuchtung.' },
      { component: 'Externe Modelle und Lizenzen', detail: 'Die Zuordnung der Figuren zu den Modellarchiven, die einzelnen Modellanpassungen und die jeweiligen Lizenzen sind offen.' },
    ],
  },
];
