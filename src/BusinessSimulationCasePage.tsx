import { StudioHero } from './StudioPages';
import { businessSimulationCase, contactEmail } from './studioContent';
import { BusinessSimulationReport, complaintRate, pipelineConcentration, simulationMetrics } from './BusinessSimulationReport';

const architectureSteps = [
  'Geschäftsvorgänge simulieren',
  'Operative Daten zusammenführen',
  'Kennzahlen und Risiken ableiten',
  'Belegte Befunde mit KI priorisieren',
  'Management-Briefing erstellen',
  'Versand kontrolliert auslösen',
] as const;

const architectureLayers = [
  ['Unternehmenssimulation', 'Geschäftsvorgänge in virtueller Unternehmenszeit abbilden', 'FastAPI, PostgreSQL, Docker'],
  ['Integration', 'Operative Daten aufbereiten und fachlich abgleichen', 'REST-API, n8n'],
  ['Business Intelligence', 'Kennzahlen, Bestandsdeckung und Risiken nach festen Regeln ableiten', 'JavaScript'],
  ['Executive Intelligence', 'Belegte Befunde für das Management priorisieren', 'Gemini'],
  ['Reporting', 'Befunde und Prüfaufgaben als Management-Briefing bereitstellen', 'HTML, Text'],
  ['Versand und Nachvollziehbarkeit', 'Berichte kontrolliert versenden und den Versandstatus nachvollziehen', 'Neon PostgreSQL, Resend'],
] as const;

const testResults = [
  ['Bericht mit KI-Priorisierung', 'Das Briefing enthielt ausschließlich fachlich belegte Befunde.'],
  ['Ersatzbericht bei ungültiger KI-Ausgabe', 'Der regelbasierte Bericht enthielt weiterhin die kritischen Risiken.'],
  ['Wiederanlauf der Integration', 'Datenquelle und Berichtsablauf waren nach dem Wiederanlauf wieder erreichbar.'],
  ['Erster Testversand', 'Die Annahme durch den Versanddienst wurde dokumentiert.'],
  ['Erneute Ausführung im selben Berichtsmodus', 'Für denselben Unternehmenszustand wurde kein weiterer Versand ausgelöst.'],
  ['Simulierter Versandfehler', 'Der Versandstatus wurde als unklar dokumentiert. Ein automatischer Neuversand blieb aus.'],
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
          intro="Welche operativen Risiken muss die Geschäftsführung zuerst prüfen? Das Business Simulation Lab führt Daten aus Vertrieb, Lager, Qualität und Finanzen zu einem Management-Briefing zusammen. Betriebswirtschaftliche Regeln liefern überprüfbare Kennzahlen. Kontrollierte KI priorisiert die daraus abgeleiteten Befunde."
          detail={<p className="studio-case__status"><strong>Getesteter Demonstrator mit synthetischen Geschäftsdaten.</strong> Der Nachweis stammt aus dem manuellen Testbetrieb im eigenen Studio. Kundenbetrieb und unbeaufsichtigter Produktivbetrieb liegen außerhalb der Freigabe.</p>}
          art={<BusinessSimulationReport />}
        />

        <section className="studio-section">
          <h2>Ausgangslage und fachliche Analyse</h2>
          <p>Vertrieb, Lager und Qualitätsmanagement beurteilen Angebote, Bestände und Reklamationen aus ihrer jeweiligen Sicht. Für die Geschäftsführung entsteht ein Lieferfähigkeitsrisiko oft erst im Zusammenhang. Ein offenes Angebot wird zum Prüfpunkt, wenn Bestand oder Beschaffungstermin die mögliche Nachfrage nicht abdecken.</p>
          <p>Die Produktentscheidung war, die Vorbereitung dieser Prüfung zu automatisieren. Das Briefing verbindet Kennzahlen mit konkreten Prüfaufgaben. Die Verantwortung für Beschaffung, Kundenkommunikation und andere Geschäftsentscheidungen bleibt beim Unternehmen.</p>
        </section>

        <section className="studio-section">
          <h2>Lösungsarchitektur</h2>
          <div className="studio-case__principle">
            <h3>Architekturprinzip</h3>
            <p><strong>Geschäftsregeln berechnen die Kennzahlen und leiten die Befunde ab. Die KI priorisiert ausschließlich diese Befunde.</strong> Kritische Befunde bleiben erhalten. Liefert die KI keine verwertbare Priorisierung, erstellt das System das Briefing regelbasiert. Die Automatisierung löst keine Geschäftsaktionen aus.</p>
          </div>
          <figure className="studio-case__flow">
            <figcaption className="studio-label">Von operativen Daten zur Entscheidungsvorbereitung</figcaption>
            <ol role="list">
              {architectureSteps.map((step) => <li key={step}>{step}</li>)}
            </ol>
          </figure>
          <CaseTable label="Ebenen der Lösungsarchitektur" headings={['Ebene', 'Aufgabe', 'Technologie']} rows={architectureLayers} />
        </section>

        <section className="studio-section">
          <h2>Fallbeispiel aus dem Simulationslauf</h2>
          <p>Das Briefing zeigt einen getesteten Unternehmenszustand zum 5. Januar 2026 in virtueller Zeit. Die Kennzahlen stammen aus der Simulation.</p>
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

          <h3>Vertriebsrisiko und mögliche Unterdeckung</h3>
          <p><strong>{pipelineConcentration} der offenen Pipeline</strong> entfallen auf SKU-P60. Acht verfügbare Einheiten stehen zwölf angebotenen gegenüber. Bei Annahme aller Angebote fehlen möglicherweise vier Einheiten. Die 21.600 € sind offenes Angebotsvolumen, weder bestätigter Auftrag noch nachgewiesener Umsatzverlust.</p>
          <p><strong>Prüfaufgabe.</strong> Angebote, Bestandsdeckung und Beschaffungstermine gemeinsam prüfen.</p>

          <h3>Qualitätsrisiko bei einem zweiten Artikel</h3>
          <p>Bei SKU-P40 wurde eine von 25 versandten Einheiten reklamiert. Die <strong>Quote von {complaintRate}</strong> führte im Simulationslauf zum Status Alarm. Beide Artikel sind demselben Lieferanten zugeordnet. Daraus lässt sich keine gemeinsame Fehlerursache ableiten.</p>
          <p><strong>Prüfaufgabe.</strong> Reklamation und Auftrag prüfen und den Lieferantenbezug anhand weiterer Belege untersuchen.</p>
        </section>

        <section className="studio-section">
          <h2>Kontrollen und Betriebsgrenzen</h2>
          <ul className="studio-case__checks">
            <li>Vor der Analyse wird die Konsistenz der Daten geprüft. Ein garantiert einheitlicher Datenstand zum selben Zeitpunkt ist damit nicht abgedeckt.</li>
            <li>Der Versand ist standardmäßig deaktiviert und wird im Testbetrieb manuell aktiviert. Das System erzwingt derzeit keine Freigabe der konkret versendeten Fassung.</li>
            <li>Die dokumentierte Annahme durch den Versanddienst ist keine Zustellgarantie.</li>
          </ul>
        </section>

        <section className="studio-section">
          <h2>Funktionsnachweis</h2>
          <p>Dokumentierte Testläufe und eine Prüfung der Integrationslogik belegen die Berichterstellung, den regelbasierten Ersatzbericht und den Umgang mit regulären sowie unklaren Versandzuständen.</p>
          <CaseTable label="Ergebnisse der technischen Funktionsprüfung" headings={['Getesteter Fall', 'Beobachtetes Ergebnis']} rows={testResults} />
          <p>Parallele Last, vollständige Anbieterausfälle und die Wiederherstellung der Versandhistorie lagen außerhalb der geprüften Szenarien.</p>
        </section>

        <section className="studio-section">
          <h2>Mein Beitrag</h2>
          <p>Ich habe das Projekt eigenständig konzipiert und umgesetzt. Dazu gehörten die fachliche Modellierung der Geschäftsprozesse, die Definition der Kennzahlen und Systemgrenzen, die Integration sowie die Durchführung und Dokumentation der Tests.</p>
        </section>

        <section className="studio-section">
          <h2>Wirtschaftliches Potenzial im Mittelstand</h2>
          <p>Verteilt sich die Informationslage über ERP-, CRM-, Lager- und Qualitätssysteme, kann ein gemeinsames Briefing den Aufwand für die Berichtsvorbereitung senken und Engpässe früher sichtbar machen. Die Simulation erlaubt es, Kennzahlen und Entscheidungsabläufe vor einer Anbindung realer Kundendaten zu erproben.</p>
          <p>Für einen Einsatz im Unternehmen müssen Kennzahlen, Datenqualität, Rollenrechte, Datenschutz, Überwachung und Freigaben zum tatsächlichen Prozess passen. Zeitersparnis, Kostensenkung und Umsatzwirkung wurden nicht gemessen.</p>
        </section>

        <section className="studio-section studio-contact">
          <div>
            <h2>Projektanfrage</h2>
            <p>Für ein Vorhaben zur Prozessautomatisierung klären wir zuerst, welche Entscheidung vorbereitet werden soll und welche Daten dafür belastbar vorliegen.</p>
          </div>
          <div className="studio-contact__links">
            <a className="studio-button" href={`mailto:${contactEmail}?subject=${encodeURIComponent('Projektanfrage – Business Simulation Lab')}`}>Projekt besprechen <span aria-hidden="true">↗</span></a>
          </div>
        </section>
      </article>
    </main>
  );
}
