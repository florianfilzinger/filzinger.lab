import type { StudioSeoPage } from './studioSeoData';

export const pausenverkaufCaseStudy = {
  path: '/case-studies/pausenverkauf',
  title: 'Pausenverkaufs-App – Digital Process Optimization | filzinger.lab',
  description: 'Implementierte Vorbestell- und Guthaben-App für den schulischen Pausenverkauf. Die Case Study zeigt Bestellablauf, Ausgabe und Einkaufsplanung.',
  schemaType: 'Article',
  eyebrow: 'AI Lab · Implementierte Anwendung',
  headline: 'Pausenverkaufs-App',
  discipline: 'Digital Process Optimization & Application Development',
  intro: 'Die Anwendung verbindet Vorbestellung, Guthaben und Ausgabe im schulischen Pausenverkauf. Die Schülerfirma erhält vor dem Verkauf eine Übersicht über die bestellten Mengen und kann nach der Pause nachvollziehen, welche Bestellungen ausgegeben wurden.',
  ctaTitle: 'Einen Arbeitsablauf digitalisieren',
  ctaText: 'Für ein ähnliches Vorhaben klären wir zuerst, welche Informationen zwischen Bestellung, Bereitstellung und Ausgabe verlässlich übergeben werden müssen.',
  subject: 'Anfrage zur Digitalisierung eines Arbeitsablaufs',
  ctaLabel: 'Projekt besprechen',
  sections: [
    {
      title: 'Ausgangslage und Prozessanalyse',
      paragraphs: [
        'Der Pausenverkauf hat zwei unterschiedliche Zeithorizonte. Einkauf und Vorbereitung brauchen die Bestellmengen vorab. Das Ausgabeteam muss am Stand in kurzer Zeit die passende Bestellung finden. Die Anwendung verbindet beide Aufgaben über den geplanten Verkaufstag.',
        'Die zentrale Entscheidung war, Vorbestellungen vom Verkauf am Stand zu trennen. Ein fester Bestellschluss schafft einen nachvollziehbaren Planungsstand. Bei der Ausgabe genügt die Abholnummer, um eine bereits bestätigte Bestellung zu finden.',
      ],
    },
    {
      title: 'Funktionsumfang und Benutzerführung',
      paragraphs: [
        '<strong>Bestellung.</strong> Schülerinnen und Schüler aktivieren einen von der Schule eingerichteten Zugang ohne private E-Mail-Adresse. Sie wählen den Verkaufstag, sehen den Bestellschluss und prüfen Warenkorb und Guthaben vor dem Absenden. Die Bestellübersicht zeigt den Status, die Abholnummer und die Möglichkeit zum fristgerechten Storno.',
        '<strong>Ausgabe und Kasse.</strong> Das Ausgabeteam arbeitet mit der Liste für den aktuellen Verkaufstag oder sucht nach der Abholnummer. Eine eigene Kassenansicht unterstützt Bareinzahlungen auf das Guthaben und die nachvollziehbare Korrektur von Fehlbuchungen.',
        '<strong>Verwaltung.</strong> Die Schülerfirma verwaltet Sortiment, Verkaufstage und Zugänge. Die Einkaufsübersicht fasst benötigte Mengen zusammen. Der Tagesabschluss unterscheidet ausgegebene, offene und stornierte Bestellungen.',
      ],
    },
    {
      title: 'Architektur und Produktentscheidungen',
      paragraphs: [
        'Die Weboberfläche basiert auf React, TypeScript und Vite. Supabase und PostgreSQL übernehmen Anmeldung, Datenhaltung und verbindliche Bestell- und Guthabenbuchungen. Die Oberfläche zeigt den voraussichtlichen Betrag, die verbindliche Prüfung erfolgt serverseitig.',
        'Bestellung, Ausgabe, Kasse und Verwaltung haben getrennte Rollen. Jede Ansicht zeigt die Angaben und Aktionen für die jeweilige Aufgabe. Bestell- und Guthabendaten werden online verarbeitet, damit der am Gerät sichtbare Stand keine abgeschlossene Buchung vortäuscht.',
      ],
    },
    {
      title: 'Funktionsstand und praktischer Nutzen',
      paragraphs: [
        'Die Abläufe sind im Anwendungscode umgesetzt. Das Repository enthält automatisierte Prüfungen unter anderem für Bestellung, Ausgabe, Guthabenbuchung und die Trennung von Rollen. Daraus lässt sich keine Aussage über Umfang oder Dauer eines laufenden Schulbetriebs ableiten.',
        'Vorbestellungen können den Einkauf besser planbar machen. Die Zuordnung per Abholnummer kann die Suche am Stand verkürzen, und der Tagesabschluss schafft eine Grundlage für die Nachbereitung. Gemessene Wartezeiten, Einsparungen und Nutzungszahlen liegen für diese Case Study nicht vor.',
      ],
    },
  ],
} as const satisfies StudioSeoPage;

export const talmannCaseStudy = {
  path: '/case-studies/talmann-unternehmensautomatisierung',
  title: 'Talmann Prozessautomatisierung – Case Study | filzinger.lab',
  description: 'Simulationsbasiertes Praxisprojekt zur Prozessautomatisierung mit n8n und KI. Die Case Study trennt Testergebnisse und wirtschaftliche Modellrechnung.',
  schemaType: 'Article',
  eyebrow: 'AI Lab · Simulationsbasiertes Praxisprojekt',
  headline: 'Talmann Prozessautomatisierung',
  discipline: 'MCP & AI Agent Architecture',
  intro: 'In einem Weiterbildungsprojekt entwickelte ein Team einen Automatisierungsprototyp für einen fiktiven Antriebstechnikhersteller. Die Fallstudie zeigt die umgesetzte Orchestrierung für Kundenservice, Vertrieb und Qualitätsmanagement und ordnet MCP als mögliche Erweiterung ein.',
  ctaTitle: 'Automatisierungspotenzial im eigenen Prozess prüfen',
  ctaText: 'Ausgangspunkt sind die wiederkehrenden Vorgänge, ihre Datenquellen und die Entscheidungen, die Mitarbeitende weiterhin übernehmen.',
  subject: 'Anfrage zur Analyse eines Automatisierungsvorhabens',
  ctaLabel: 'Projekt besprechen',
  sections: [
    {
      title: 'Geschäftsprozesse im Fallszenario',
      paragraphs: [
        'Das fiktive Fallszenario setzt 320 Kundenanfragen pro Woche und einen Standardfallanteil von 62 % an. Das Qualitätsmanagement erkennt Auffälligkeiten erst verzögert, und Vertriebsanfragen bleiben bei manueller Zuordnung länger liegen. Das Team priorisierte wiederkehrende Schritte mit klaren Eingaben und prüfbaren Ergebnissen.',
        'Die zentrale Entscheidung war ein gemeinsamer Eingang für Anfragen mit eigenständigen Fachabläufen. Damit kann jeder Bereich auf seine Daten und Entscheidungskriterien zugreifen. Unklare Vorgänge bleiben bei den zuständigen Mitarbeitenden.',
      ],
    },
    {
      title: 'Fachabläufe und Orchestrierung',
      paragraphs: [
        '<strong>Kundenservice.</strong> Auftragsdaten abrufen und Antwortentwürfe vorbereiten. Unklare Fälle werden zur manuellen Bearbeitung weitergegeben.',
        '<strong>Qualitätsmanagement.</strong> Reklamationen erfassen, Kennzahlen auswerten und bei einer Überschreitung der festgelegten Schwelle einen internen Hinweis auslösen.',
        '<strong>Vertrieb.</strong> Leads aufnehmen, nach geschätztem Auftragswert priorisieren und zuständige Mitarbeitende informieren.',
      ],
    },
    {
      title: 'KI-Architektur, Schnittstellen und MCP',
      paragraphs: [
        'n8n steuert die Fachabläufe. Gemini unterstützt die Textklassifikation und die Erstellung von Antwortentwürfen. Eine REST-Mock-API liefert simulierte Geschäftsdaten, Neon PostgreSQL hält ausgewählte Vorgänge fest und Resend dient für interne Testbenachrichtigungen.',
        'Die KI übernimmt klar begrenzte Aufgaben. Regeln und Schnittstellen bestimmen die weitere Verarbeitung, Kundenantworten bleiben unter menschlicher Kontrolle. MCP kommt als mögliche Schnittstelle zwischen Agenten und Fachwerkzeugen infrage. Die vorliegenden Workflow-Exporte belegen eine direkte API-Anbindung. Eine MCP-Integration ist für den Prototyp nicht nachgewiesen.',
      ],
    },
    {
      title: 'Erprobte Funktionen und eigener Beitrag',
      paragraphs: [
        'Die Projektunterlagen dokumentieren ausgewählte Testläufe für Zuordnung und Weiterleitung, Auftragsabfragen, Lead-Verarbeitung, Datenbankeinträge, interne Testmails und Qualitätsalarme. Die Tests fanden in der simulierten Umgebung statt. Eine repräsentative Messung der Zuordnungsqualität und ein Produktivbetrieb sind nicht belegt.',
        'Mein Schwerpunkt lag auf der Zuordnung eingehender Anfragen und der Verbindung der Fachabläufe. Ich wirkte an der technischen Erprobung und der Vorbereitung der Wirtschaftlichkeitsbetrachtung mit. Die Fachabläufe und das Gesamtkonzept entstanden im Team.',
      ],
    },
    {
      title: 'Wirtschaftliches Potenzial laut Modellrechnung',
      paragraphs: [
        'Das Basisszenario rechnet mit 30 % weniger Bearbeitungszeit bei Standardanfragen, 10 % geringeren Fehlerkosten und dem Deckungsbeitrag aus drei zusätzlichen Aufträgen pro Jahr. Bei angenommenen <strong>24.000 € Kosten im ersten Jahr</strong> ergeben sich <strong>39.541 € jährlicher Modellnutzen</strong>, rechnerisch 64,8 % ROI im ersten Jahr und rund 6,4 Monate bis zur Amortisation.',
        'Ohne zusätzliche Aufträge sinkt der Modellnutzen auf 26.041 €. Der modellierte ROI beträgt dann 8,5 %, die rechnerische Amortisationsdauer rund 10,8 Monate. Die Rechnung unterstellt gleichmäßigen Nutzen ab dem ersten Monat. Frei werdende Arbeitszeit führt nur bei entsprechender Verwertung zu wirtschaftlichem Nutzen. Kundeneinsparungen wurden nicht gemessen.',
      ],
    },
  ],
} as const satisfies StudioSeoPage;
