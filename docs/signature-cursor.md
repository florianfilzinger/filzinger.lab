# Filzinger Signature Cursor

Die React-Komponente `SignatureCursor` ist im Seitengerüst eingebunden. Der 5,5 px große weiße Kern des Studio-Profils folgt den Pointer-Koordinaten direkt. Hover- und Klickzustände verändern nur Kern und Glow. Eine durchgehende Canvas-Spur mit hellem Energiekern und transparenten violetten Rändern wächst mit der Geschwindigkeit und klingt nach der Bewegung ab. Das Spotlight ist auf den aktuell berührten Hero begrenzt.

## Profile

Die Einstellungen stehen in `src/signatureCursorProfiles.ts`. Filzinger Product Studio und Filzinger AI Consulting verwenden beide das Profil `studio` und dieselben vier Cursor-Dateien.

| Einstellung | Bedeutung |
| --- | --- |
| `enabled` | Schaltet das Profil ein oder aus. |
| `cursorSize` | Durchmesser des Kerns in CSS-Pixeln. |
| `glowIntensity`, `plasmaIntensity`, `spotlightIntensity` | Intensität der drei Effekte. |
| `maxTrailLength` | Maximale Länge der Spur in CSS-Pixeln. |
| `trailSamples` | Maximale Anzahl gesammelter Stützpunkte der durchgehenden Spur. |

Die Komponente arbeitet mit Mouse-Pointer-Events. Touch, Reduced Motion, erzwungene Systemfarben und fehlende Canvas-Unterstützung behalten den nativen Zeiger. Dazu kommen Text, Eingaben, deaktivierte Elemente, Resize und Drag. Ein Element mit `data-signature-cursor-native` kann den nativen Zeiger für einen weiteren Bereich erzwingen.

## Lokale Abnahme

- `npm run build`, `npm run lint` und `git diff --check` bestanden. Build und Lint enthalten die TypeScript-Prüfung.
- Chromium bei 320, 390, 768 und 1440 px. Kernposition, Hover- und Klickzustände, Abklingen der Spur und Hero-Spotlight geprüft. In der lokalen Bewegungsprobe war die sichtbare Spur bei mittlerer Geschwindigkeit rund 46 CSS-Pixel breit in Bewegungsrichtung. Beim schnellen Bogen waren es rund 112 CSS-Pixel in horizontaler Ausdehnung.
- Native Texteingabe, Textauswahl, Resize- und Drag-Cursor, deaktivierte Buttons, Scrollen, Tastaturfokus und Navigation im Browser geprüft. Touch, Reduced Motion, Forced Colors, fehlender Canvas-Kontext und simulierter Verlust des Kontexts geprüft.
- Nach dem Auslaufen der Spur und beim simulierten Tabwechsel waren keine Cursor-Frames mehr aktiv.
- Axe meldete auf der Startseite keine Verstöße in den geprüften WCAG-A/AA-Regeln. Die Tastaturnavigation blieb funktionsfähig.
- Im lokalen Chromium-Messlauf bei DPR 2 lag die JavaScript-Zeit der Animationscallbacks im 95. Perzentil bei rund 0,2 ms. Es gab keine gemessenen Layoutverschiebungen. Der Studio-Canvas arbeitete mit 600 × 600 Pixeln, bei DPR 3 wurde auf 750 × 750 Pixel begrenzt.

## Gemeinsame Freigabeprüfung

Chromium 158 und WebKit 26.6 haben den Cursor auf beiden Websites bei 320, 390, 768 und 1440 px geprüft. Der 5,5 px große Kern folgt in beiden Designs exakt der Eingabe. Gemessen und visuell geprüft wurden die sichtbare Spur, der auf den Hero begrenzte Spotlight-Effekt, das Auslaufen in Ruhe und die Canvas-Fläche bei DPR 2. Die Browserprüfungen deckten außerdem Link- und Button-Zustände, Klick, Scrollen, Navigation, Tastatur, native Textauswahl, Eingabefelder, Touch und Reduced Motion ab. Die axe-Prüfungen auf beiden Startseiten, im AI Lab und im Consulting Knowledge Hub ergaben keine Verstöße in den geprüften WCAG-A/AA-Regeln.
