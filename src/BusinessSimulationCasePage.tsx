import { StudioHero } from './StudioPages';
import { businessSimulationCase, contactEmail } from './studioContent';
import { BusinessSimulationReport, complaintRate, pipelineConcentration, simulationMetrics } from './BusinessSimulationReport';

const architectureSteps = [
  'Business Simulation Lab',
  'REST-API / n8n',
  'Deterministische Analyse',
  'Kontrollierte KI-Priorisierung mit Fallback',
  'Rendering',
  'Versandfreigabe (manuelle Aktivierung)',
  'Neon-Reservierung',
  'Resend',
  'Neon-Status',
] as const;

const architectureLayers = [
  ['Operative Simulation', 'Virtuelle Unternehmenszeit, Geschäftsvorgänge und Ereignisse', 'FastAPI, PostgreSQL, Docker'],
  ['Integration', 'Datenabruf, Pagination, Plausibilitäts- und Konsistenzprüfung', 'REST-API, n8n'],
  ['Business Intelligence', 'Kennzahlen, Bestandsdeckung, Qualitätsrisiken und Konzentrationsanalyse', 'Deterministische Geschäftslogik, JavaScript'],
  ['Executive Intelligence', 'Auswahl und Reihenfolge belegter Befunde und Maßnahmen', 'Gemini, strukturierte Ausgabe, Validierung'],
  ['Reporting', 'Management-Briefing in HTML und Text', 'Regelbasiertes Rendering'],
  ['Versand & Audit', 'Atomare Reservierung, Versandreferenz und Fehlerstatus', 'Neon PostgreSQL, Resend'],
] as const;

const testResults = [
  ['Gültige KI-Ausgabe', 'Bericht aus dem freigegebenen Befundkatalog erzeugt'],
  ['Erzwungener Fallback und ungültige KI-Ausgabe', 'Regelbasierter Ersatzbericht mit kritischen Risiken erzeugt'],
  ['Neuerstellung des n8n-Containers', 'Beide Docker-Netze wieder verbunden; API und Workflow anschließend erreichbar'],
  ['Erstmaliger Versand eines neuen Zustands', 'Resend-ID und Zeitstempel im Journal gespeichert'],
  ['Erneute Ausführung desselben Zustands', 'Zweite Reservierung abgelehnt; kein erneuter Versand ausgelöst'],
  ['Absichtlich ungültiger Versandendpunkt', 'Fehlerpfad ausgeführt und zunächst als unklarer Versandstatus protokolliert'],
] as const;

function CaseTable({ label, headings, rows }: {
  label: string;
  headings: readonly string[];
  rows: readonly (readonly [string, ...string[]])[];
}) {
  return (
    <table className="studio-case__table">
      <caption className="sr-only">{label}</caption>
      <thead>
        <tr>{headings.map((heading) => <th key={heading} scope="col">{heading}</th>)}</tr>
      </thead>
      <tbody>
        {rows.map(([name, ...cells]) => (
          <tr key={name}>
            <th scope="row">{name}</th>
            {cells.map((cell) => <td key={cell}>{cell}</td>)}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function BusinessSimulationCasePage() {
  return (
    <main className="studio-main studio-case" id="main-content" tabIndex={-1}>
      <article>
        <StudioHero
          label="AI Lab · Eigenprojekt"
          title={businessSimulationCase.headline}
          variant="case"
          subtitle={
            <>
              <p className="studio-case__subtitle"><strong>Executive Intelligence für vernetzte Unternehmensprozesse</strong></p>
              <p className="studio-case__provenance">Release R1.1 · <time dateTime={businessSimulationCase.date}>Dezember 2026</time></p>
            </>
          }
          intro="Das Business Simulation Lab verbindet eine operative Unternehmenssimulation mit betriebswirtschaftlicher Analyse und kontrollierter KI-Priorisierung. Aus Daten zu Vertrieb, Lager, Qualität und Finanzen entsteht ein Management-Briefing mit überprüfbaren Kennzahlen und konkreten Prüfaufgaben."
          detail={<p className="studio-case__status"><strong>Getesteter Demonstrator mit synthetischen Geschäftsdaten.</strong> Freigegeben für den manuellen Testbetrieb in der eigenen Umgebung. Kein Kundenprojekt und kein unbeaufsichtigter Produktivbetrieb.</p>}
          art={<BusinessSimulationReport />}
        />

        <section className="studio-section">
          <h2>Ausgangslage</h2>
          <p>Ein Vertriebsteam sieht offene Angebote, das Lager sieht verfügbare Bestände, das Qualitätsmanagement sieht Reklamationen. Die Geschäftsführung benötigt jedoch eine bereichsübergreifende Sicht: Welche Risiken hängen zusammen? Welche Kennzahlen sind belastbar? Wo besteht konkreter Handlungsbedarf?</p>
          <p>Eine reine KI-Zusammenfassung genügt dafür nicht. Wenn ein Sprachmodell Kennzahlen selbst interpretiert oder Zusammenhänge ohne Beleg behauptet, entstehen zusätzliche Entscheidungsrisiken. Deshalb trennt die Architektur Berechnung, fachliche Bewertung, KI-Priorisierung und Versand voneinander.</p>
        </section>

        <section className="studio-section">
          <h2>Lösungsarchitektur</h2>
          <div className="studio-case__principle">
            <h3>Architekturprinzip</h3>
            <p><strong>Die Geschäftslogik berechnet die Fakten. Die KI priorisiert ausschließlich vorgegebene Befunde.</strong> Der Bericht übernimmt keine frei formulierten Modellaussagen. Bei ungültiger KI-Ausgabe entsteht ein deterministischer Ersatzbericht.</p>
          </div>
          <figure className="studio-case__flow">
            <figcaption className="studio-label">Ablauf vom Simulationszustand bis zum Versandstatus</figcaption>
            <ol role="list">
              {architectureSteps.map((step) => <li key={step}>{step}</li>)}
            </ol>
          </figure>
          <CaseTable label="Ebenen der Lösungsarchitektur" headings={['Ebene', 'Aufgabe', 'Technologie']} rows={architectureLayers} />
        </section>

        <section className="studio-section">
          <h2>Anwendungsszenario: Vertrieb, Lieferfähigkeit und Qualität</h2>
          <p>Beispiel eines tatsächlich durchlaufenen Simulationszustands vom 5. Januar 2026 (virtuelle Zeit). Die Zahlen sind synthetisch und keine realen Geschäftsergebnisse.</p>
          <figure className="studio-case__metrics">
            <figcaption className="studio-label" id="simulierte-kennzahlen">Simulierte Kennzahlen</figcaption>
            <dl aria-labelledby="simulierte-kennzahlen">
              {simulationMetrics.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </figure>

          <h3>Vertriebsrisiko: konzentrierte Pipeline und mögliche Unterdeckung</h3>
          <p><strong>{pipelineConcentration} der offenen Pipeline</strong> entfallen auf einen einzelnen Artikel (SKU-P60). Von zwölf angebotenen Einheiten sind acht verfügbar. Daraus ergibt sich eine <strong>mögliche Unterdeckung von vier Einheiten</strong>. Bei einer Realisierung der Angebote besteht ein Lieferfähigkeitsrisiko; die zugehörige Pipeline von 21.600 € ist jedoch weder ein bestätigter Auftrag noch ein nachgewiesener Umsatzverlust.</p>
          <p><strong>Management-Impuls:</strong> Offene Angebote, Bestandsdeckung und Beschaffungstermine gemeinsam prüfen.</p>

          <h3>Qualitätsrisiko: Auffälligkeit bei einem zweiten Artikel</h3>
          <p>Für SKU-P40 weist die API bei einer reklamierten von 25 versandten Einheiten eine <strong>Quote von {complaintRate} und den Status Alarm</strong> aus. Beide Artikel werden demselben Lieferanten zugeordnet. Dies begründet eine bereichsübergreifende Prüfung, aber keine Aussage über eine gemeinsame Fehlerursache.</p>
          <p><strong>Management-Impuls:</strong> Reklamation und betroffenen Auftrag prüfen, Ursachenanalyse starten und Lieferantenbezug anhand weiterer Belege untersuchen.</p>
          <p>Das Beispiel zeigt, wie das System operative Signale zu einer strategisch relevanten Fragestellung zusammenführt. Es ersetzt keine Geschäftsentscheidung und löst keine Bestellungen oder sonstigen Geschäftsaktionen aus.</p>
        </section>

        <section className="studio-section">
          <h2>Kontrollierte KI statt Blackbox</h2>
          <ul className="studio-case__checks">
            <li>Geldbeträge werden in Integer-Cent berechnet; die KI berechnet keine verbindlichen Kennzahlen.</li>
            <li>Ereignisanker, Run-ID, Simulationszeit und Datenvollständigkeit werden vor der Analyse geprüft. Das ist eine Konsistenzkontrolle, keine transaktionale Snapshot-Garantie.</li>
            <li>Das Sprachmodell wählt IDs aus einem fachlich definierten Katalog. Unbekannte IDs, Duplikate oder fehlende kritische Risiken führen zur Verwerfung der Auswahl.</li>
            <li>Kritische Befunde bleiben im Bericht enthalten. Bei einer ungültigen Ausgabe greift ein regelbasierter Ersatzbericht.</li>
            <li>Der Versand ist standardmäßig deaktiviert. Testversand erfordert eine manuelle Aktivierung; eine technisch erzwungene Freigabe der tatsächlich versendeten Fassung existiert noch nicht.</li>
          </ul>
        </section>

        <section className="studio-section">
          <h2>Zuverlässigkeit und technischer Funktionsnachweis</h2>
          <p>Die operative Simulation läuft getrennt von der Intelligence-Anwendung. n8n greift über ein internes Docker-Netz auf die REST-API zu. Ein separates PostgreSQL-Journal in Neon dokumentiert Versandreservierungen, erfolgreiche API-Annahmen und unklare Versandzustände. Eine eindeutige Berichtskennung und eine atomare Reservierung verhindern eine zweite Reservierung desselben Unternehmenszustands im gleichen Berichtsmodus. Fehler führen nicht zu einem automatischen Neuversand.</p>
          <CaseTable label="Ergebnisse der technischen Funktionsprüfung" headings={['Getesteter Fall', 'Beobachtetes Ergebnis']} rows={testResults} />
          <p>Der Nachweis basiert auf dokumentierten Live-Testdurchläufen in der eigenen Umgebung und einem statischen Audit des Workflow-Exports. Die Annahme durch den Mailprovider ist nicht mit einer Zustellgarantie gleichzusetzen. Parallele Lasttests, vollständige Anbieterausfälle und Wiederherstellungstests des Versandjournals sind nicht Bestandteil dieser Abnahme.</p>
        </section>

        <section className="studio-section">
          <h2>Mein Beitrag</h2>
          <p>Konzeption und Umsetzung als eigenständiges Portfolio-Projekt: vom Entwurf der Unternehmenssimulation und der Systemgrenzen über die API-Integration, die betriebswirtschaftliche Analyse und KI-Kontrolllogik bis zum dokumentierten Testbetrieb. Die Entwicklung erfolgte mit KI-gestützten Entwicklungswerkzeugen und manueller Einrichtung, Integration und Abnahme der Komponenten.</p>
        </section>

        <section className="studio-section">
          <h2>Übertragbarkeit auf den Mittelstand</h2>
          <p>Das Architekturprinzip eignet sich insbesondere für Unternehmen, in denen operative Informationen über ERP-, CRM-, Lager- und Qualitätssysteme verteilt vorliegen. Die Simulation ermöglicht, Integrations- und Entscheidungslogik zunächst ohne reale Kundendaten zu erproben. In einem konkreten Kundenprojekt müssten Datenqualität, Kennzahlendefinitionen, Rollenrechte, Datenschutz, Monitoring und Freigabeprozesse auf die tatsächlichen Systeme abgestimmt werden.</p>
          <p>Der erwartete Nutzen liegt in einer konsistenteren Informationsbasis, frühzeitigerer Sichtbarkeit von Risiken und einem strukturierten Managementdialog. Eine reale Zeitersparnis, Kostensenkung oder Umsatzsteigerung wurde in diesem Projekt nicht gemessen.</p>
          <p><strong>Fazit:</strong> KI ist hier keine Quelle verbindlicher Unternehmenszahlen. Sie ist eine kontrollierte Unterstützung bei der Priorisierung bereits nachvollziehbarer Informationen.</p>
        </section>

        <section className="studio-section studio-contact">
          <div>
            <h2>Projektanfrage</h2>
            <p>Sie möchten operative Daten aus verschiedenen Systemen in eine belastbare Entscheidungsgrundlage überführen? Der erste Schritt ist eine Analyse Ihrer Datenquellen, Kennzahlen und Entscheidungsprozesse.</p>
          </div>
          <div className="studio-contact__links">
            <a className="studio-button" href={`mailto:${contactEmail}?subject=${encodeURIComponent('Projektanfrage – Business Simulation Lab')}`}>Projekt besprechen <span aria-hidden="true">↗</span></a>
          </div>
        </section>
      </article>
    </main>
  );
}
