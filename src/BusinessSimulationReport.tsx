export const simulationMetrics = [
  ['Netto fakturiert', '30.000 €'],
  ['Modellmarge nach geschätzten Fehlerkosten', '9.550 €'],
  ['Offene Vertriebspipeline', '26.625 €'],
  ['Lagerwert plus offene Forderungen', '65.000 €'],
] as const;

export const pipelineConcentration = '81,13 %';
export const complaintRate = '4 %';

export function BusinessSimulationReport() {
  return (
    <figure className="studio-report">
      <figcaption className="studio-report__caption">
        <span className="studio-report__eyebrow">Stilisierte Reportvorschau</span>
        <span className="studio-report__data">Synthetische Daten</span>
      </figcaption>
      <div className="studio-report__body">
        <div className="studio-report__heading">
          <strong lang="en">Executive Intelligence Report</strong>
          <span>Simulationsstand <time dateTime="2026-01-05">5. Januar 2026</time></span>
        </div>
        <dl className="studio-report__metrics">
          {simulationMetrics.map(([label, amount]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{amount}</dd>
            </div>
          ))}
        </dl>
        <dl className="studio-report__risks">
          <div>
            <dt>Vertriebsrisiko <span>SKU-P60</span></dt>
            <dd><strong>{pipelineConcentration}</strong> der offenen Pipeline entfallen auf diesen Artikel. Acht von zwölf angebotenen Einheiten sind verfügbar.</dd>
          </div>
          <div>
            <dt>Qualitätsrisiko <span>SKU-P40</span></dt>
            <dd><strong>{complaintRate}</strong> Reklamationsquote (1 von 25 versandten Einheiten). Status im Simulationslauf: Alarm.</dd>
          </div>
        </dl>
      </div>
    </figure>
  );
}
