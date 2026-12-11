# Betreiberfragen vor der Veröffentlichung

Arbeitsgrundlage ist der Pre-Launch-Audit vom 10.12.2026. Diese Liste gilt für Filzinger AI Consulting und Filzinger Product Studio. Sie dokumentiert offene Entscheidungen zur Freigabe.

## Anbieter, Verträge und Barrierefreiheit

- B-01. Je Marke tatsächlichen Betreiber, Rechtsform, Niederlassung und Erreichbarkeit bestätigen. Registereintrag, Vertretung, USt-IdNr. oder W-IdNr. sowie Gewerbe oder Freiberuflichkeit auf Relevanz prüfen. Bei journalistisch-redaktionellen Angeboten die Zuordnung nach § 18 Abs. 2 MStV fachjuristisch klären.
- B-02. Für spätere Abschlüsse per Mail, App oder Store Verbraucherrolle, konkreten Vertragsschluss, Pflichtinformationen, Preise, Widerruf, digitale Produktpflichten und VSBG prüfen. Für BFSG und BFSGV die tatsächlich angebotene Dienstleistung und eine mögliche Kleinstunternehmensausnahme bestätigen.
- C-07. Vor dem ersten Termin mit einer Schule Datenverantwortlichkeiten, eingesetzte Dienste, Konten, Altersgrenzen, Fotos und Aufzeichnungen abstimmen. Personenbezogene Schülerdaten und Freitexte mit solchen Angaben aus Übungen und KI-Eingaben heraushalten.

## Anbieter und Datenschutz

- C-04, S-01, B-03. Für das tatsächliche Cloudflare-Pages- und Gmail-Setup die Empfänger, Rollen, gegebenenfalls Auftragsverarbeitung, Zugriffsländer, Übermittlungsgrundlagen, Einsicht in Garantien sowie konkrete Löschfristen oder belastbare Kriterien für Logs und E-Mail bestätigen. Die Änderungen an den Erklärungen dokumentieren nachgewiesene Abläufe. Sie belegen keine Verträge, produktiven Kontoeinstellungen oder Garantien.
- B-03. Klären, ob Produkt-Update-Anfragen einmalig beantwortet oder für einen Verteiler genutzt werden. Vor einem Verteiler Opt-in oder einschlägige Ausnahme, Abmeldung und Dokumentation festlegen.
- S-02. Vor Produktfreigaben die tatsächlichen WeightCoach-Funktionen gegenüber der öffentlich beschriebenen Zweckbestimmung prüfen. Für gesundheitsbezogene Daten Rechtsgrundlagen nach Art. 6 und 9 DSGVO, Empfänger, Modellaufrufe, Löschung sowie die Notwendigkeit einer Datenschutz-Folgenabschätzung dokumentieren. Eine mögliche Medizinprodukte-Relevanz fachlich prüfen. Die separate App war nicht Gegenstand der Änderungen.
- B-04. Für tatsächliche KI-Systeme Zweck, Anbieter- und Betreiberrolle, KI-Kompetenz, Transparenz, menschliche Kontrolle und verwendete Daten je Einsatz dokumentieren. Der Consulting-Check nutzt feste Regeln und kein KI-Modell.

## Assets, 3D und Infrastruktur

- S-04. Vor Veröffentlichung von MakerWorld-Modellen oder anderen Downloads die Rechtekette, Lizenzbedingungen, erlaubte kommerzielle Nutzung und erforderliche Hinweise prüfen. Vor physischer Vermarktung bestimmungsgemäße Verwendung, Belastungsgrenzen, Produktsicherheit und Herstellerpflichten dokumentieren. Elektrische, thermisch belastete und andere regulierte Bauteile gesondert prüfen.
- S-05, B-07. Die nicht im Studio-Quellcode referenzierten Dateien unter `public/stitch/` bleiben erhalten, bis direkte externe Verwendungen geprüft sind. Nutzungsrechte für Porträts, Workflow-Abbildungen, Marken-, KI- und MakerWorld-Motive belegen.
- B-06. Die Header-Dateien vor Freigabe in Cloudflare Preview überprüfen. Für aussagekräftige CSP-Berichte gegebenenfalls einen freigegebenen Reporting-Endpunkt mit geklärter Verarbeitung einrichten. HSTS erst nach Bestätigung der HTTPS-Konfiguration und aller betroffenen Hostnamen aktivieren.
- B-08. Im Cloudflare Preview Canonicals, Slash-Weiterleitungen, HTTP-Header und 404-Verhalten prüfen. Vor Produktionsumschaltung Ziel-Commit, Build-Artefakt und den letzten funktionierenden Deployment-Stand samt Rückrollweg festhalten.
