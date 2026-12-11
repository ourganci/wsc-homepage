# WSC Homepage

Statische, responsive Vereinswebsite auf Basis des vorhandenen WSC-Homepage-Entwurfs. Gebaut mit Astro, TypeScript und Vanilla CSS. Es gibt kein Backend und keine Datenbank.

## Lokal starten

Voraussetzung: Node.js 20.3.0 oder neuer.

```sh
npm install
npm run dev
```

Die angezeigte lokale Adresse im Browser öffnen (standardmäßig `http://localhost:4321`). Für eine Produktionsversion:

```sh
npm run build
npm run preview
```

Der fertige statische Build liegt in `dist/` und kann auf einem statischen Webhost veröffentlicht werden.

## Vereinsdaten

Vereinsname, Kontaktdaten, Trainingszeiten, Trainingsort und Trainer werden zentral in `src/data/club.ts` gepflegt. Aktuell trainieren Kinder und Jugendliche von 6 bis 15 Jahren gemeinsam. Separate Kinder-, Jugend- und Erwachsenengruppen sind als geplant gekennzeichnet. Ein Probetraining ist kostenlos; Interessierte fragen den Termin vorher per E-Mail an und bringen Sportbekleidung sowie Sportschuhe mit.

Die Vereinsanschrift steht im Impressum. Die Trainingsstätte ist separat angegeben; der Name des gastgebenden Vereins wird nicht veröffentlicht. Die Mitgliedsanfrage und die zugehörigen Datenschutzhinweise liegen unter den bestätigten Adressen der Vereinsverwaltung.

## Gestaltung und Bild

Designwerte liegen in `src/styles/tokens.css`, die übrigen Regeln in `src/styles/global.css`. Die Abschnitte sind in `src/components/` aufgeteilt. Das vom Verein bereitgestellte Originalfoto liegt unter `public/images/finalkampf.jpg`; die breite Hero-Version liegt als WebP unter `public/images/finalkampf-wide.webp`. Die weiteren Motive für Verein, Kinder, Jugendliche, Erwachsene, Wettkampf und Footer liegen als WebP unter `public/images/`. Inter und Barlow Condensed werden lokal aus `public/fonts/` geladen. Die WOFF2-Dateien stammen aus der Google-Fonts-Auslieferung, die OFL-Lizenzen liegen bei. Alle Bilder und Schriftdateien sind lokal verfügbar.
