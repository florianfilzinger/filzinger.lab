# Filzinger Product Studio

Die Website stellt das unabhängige Entwicklungsstudio mit AI Lab und 3D Lab vor. Die deutsche Redaktion nutzt englische Markennamen und den englischen Claim „From intelligence to reality.“

## Lokal entwickeln

```sh
npm ci
npm run dev
npm run lint
npm run build
npm run preview
```

React, TypeScript und Vite bilden weiterhin die Basis. Der Build rendert indexierbare Routen als HTML vor, erzeugt `sitemap.xml` und stellt `404.html` sowie die vorhandene Cloudflare-Pages-Konfiguration in `dist/` bereit. Die lokale Vite-Vorschau kann bei Pfaden ohne abschließenden Schrägstrich auf die Startdatei zurückfallen. Der Client gleicht die angeforderte Route mit dem ausgelieferten HTML ab und rendert bei Bedarf die richtige Seite.

## Navigation und Bestand

| Bereich | Ziel |
| --- | --- |
| Startseite | `/` |
| AI Lab | `/ai-lab/` |
| 3D Lab | `/3d-lab/` |
| Projekte | `/projekte/` |
| Über das Studio | `/studio/` |
| Kontakt | `/#contact` |

Die Produktübersicht und die Seite über digitale Produktarbeit bleiben unter `/produkte` und `/product-studio` erreichbar und verweisen auf die neuen Bereiche. Produktdetails, Case Studies, Wissen, Rechtstexte und bisherige Startseitenanker bleiben erreichbar.

## Redaktion und Gestaltung

- [Studioinhalte](src/studioContent.ts) bündelt Labs, Projektstatus, optionale Projektdetails und den 3D-Entwicklungsprozess. Die vier Statuswerte sind **Konzept**, **Prototyp**, **In Entwicklung** und **Veröffentlicht**.
- Die Projektliste verwendet auf Startseite, Lab-Seiten und Projektübersicht dieselbe Darstellung. WeightCoach AI ist veröffentlicht, Fußball Training AI ist in Entwicklung. Die verwendete WeightCoach-Feature-Vorschau stammt aus dem Produkt-Repository und zeigt Beispieldaten.
- Für 3D-Projekte reicht ein Eintrag in `physicalProjects`. Für CAD-Ansichten und Fotos sind Alternativtext und Bildmaße anzugeben. Material, Konstruktion, Modellseite und direkter Download sind optional. `makerWorldProfile.url` aktiviert den Profillink. Die Galerie erscheint, sobald Projekte oder ein verifizierter Profillink vorliegen.
- Würfelsignet, Wortmarke, dunkler Grund und Violett entwickeln die vorhandene Identität weiter. Die Labs teilen Typografie, Bildformat und Seitengerüst. Die Dachmarke führt mit dem Würfelsignet und gleichwertigen Lab-Einstiegen. Die SVG-Systemzeichnung des AI Labs visualisiert Orchestrierung und Datenflüsse. Sechs illustrierte Prozessschritte vermitteln die physische Entwicklung im 3D Lab. Das 3D Lab übernimmt Graphit, Würfelgeometrie und gerichtetes violettes Kantenlicht aus dem gelieferten MakerWorld-Banner. Die Website verwendet dafür den freigestellten Würfel als eigenständiges WebP. Projekt- und Porträtbilder werden verzögert geladen.
- Die Seitenmetadaten und JSON-LD-Daten stehen in [siteSeo.ts](src/siteSeo.ts). Der aktualisierte Social Preview führt beide Labs. Kontakt und Produkt-Updates nutzen die vorhandene E-Mail-Adresse.

## Prüfung und offene Inhalte

TypeScript und Produktionsbuild liefen erfolgreich durch. Der statische Check prüfte 31 Seiten einschließlich aller 27 Bestands-URLs, 791 interne Links, Sitemap, Canonicals, Open Graph und JSON-LD. In Chrome, Firefox und WebKit wurden sieben Routen bei 320, 390 und 1440 px sowie die wichtigsten Navigationswege geprüft. Axe-core meldete auf den sieben geprüften Seiten keine Verstöße. Für WCAG 2.2 AA bleiben eine vollständige manuelle Prüfung und Tests mit assistiven Technologien offen.

Für den Ausbau fehlen ein verifizierter MakerWorld-Profillink, veröffentlichte Modelllinks sowie freigegebene CAD-Ansichten, Prototypfotos und Materialangaben. Für Fußball Training AI können verifizierte Screenshots, Technologien sowie freigegebene Repository- oder Demo-Links ergänzt werden.
