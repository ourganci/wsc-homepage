# WSC Homepage

Statische, responsive Vereinswebsite auf Basis des vorhandenen WSC-Homepage-Entwurfs. Gebaut mit Astro, TypeScript und Vanilla CSS. Es gibt kein Backend und keine Datenbank.

## Vorschau auf GitHub Pages

- **Repository:** [github.com/ourganci/wsc-homepage](https://github.com/ourganci/wsc-homepage)
- **Testversion:** <https://ourganci.github.io/wsc-homepage/> (nach Aktivierung und erfolgreichem ersten Deployment)
- Pushes auf `main` und manuelle Starts unter **Actions → Deploy preview to GitHub Pages → Run workflow** bauen und veröffentlichen die Vorschau.
- Der Workflow installiert exakt `package-lock.json` mit `npm ci`, prüft TypeScript und erstellt den statischen Astro-Build.
- Die Pages-Testversion sendet `noindex, nofollow`. Lokale Builds und eine spätere STRATO-Bereitstellung übernehmen diese Test-Metadaten nicht.

## Seitenarchitektur und Navigation

`src/layouts/BaseLayout.astro` verwaltet Dokumentgerüst, Seitentitel, Meta-Beschreibung, Favicons und globale Styles. `src/layouts/PageLayout.astro` bindet Header, Hauptinhalt, Footer und die Reveal-Initialisierung für reguläre Seiten ein. `src/layouts/LegalLayout.astro` baut darauf auf und ergänzt die schmale Lesespalte der Rechtsseiten. `src/components/PageIntro.astro` ist als kompakter Einstieg für künftige Inhaltsseiten vorbereitet. Seine visuelle Abnahme erfolgt mit dem ersten Einsatz auf einer Fachseite.

Interne Seiten- und Ressourcenpfade werden über `sitePath()` in `src/utils/site-path.ts` gebildet. Der Root-Build verwendet `/`, GitHub Pages verwendet `/wsc-homepage/`. So bleiben interne Seitenlinks, Anker und öffentliche Assets in beiden Ausgaben im passenden Basisverzeichnis.

Die sichtbare Vereinsbezeichnung wird zentral in `src/data/club.ts` als `WSC Mainz e.V.` gepflegt. Der rechtliche Vereinsname bleibt separat. Die aktuelle Hauptnavigation führt zu Verein, Training, Wettkampf und Kontakt. „Mitglied werden“ ist der primäre Header-CTA und verweist auf die Vereinsapp. Die Startseite ist über das Logo erreichbar und erscheint zusätzlich im mobilen Menü. Noch nicht vorhandene Seiten wie Aktuelles und Sponsoren werden erst verlinkt, sobald ihre Inhalte und Routen veröffentlicht werden.

Die technische Grundlagenphase WEB-07C ist abgeschlossen. Die vorhandenen Seiten und gemeinsamen Layouts bereiten die Multi-Page-Struktur vor. Die Migration der Inhalte auf Fachseiten und die Erstellung dieser Seiten stehen noch aus.

## Entwicklung und Build

```sh
npm ci
npm run dev
npm run check
npm run build
npm run preview
```

GitHub Pages nutzt den Repository-Unterpfad `/wsc-homepage`. Für lokale Entwicklung und eine spätere Veröffentlichung auf der STRATO-Produktivdomain bleibt der Standardpfad `/`; dafür sind keine Änderungen an Vereinsinhalten oder umfangreiche Quellcodeanpassungen nötig. STRATO, DNS und Produktivdeployment werden durch diesen Preview-Workflow nicht verändert.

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

## Designsystem

### Verbindliche Standards

- **Farbe.** Navy trägt Marke und dunkle Flächen, Weiß die primären Inhaltsflächen. Kühle Grautöne trennen neutrale Bereiche. Blau kennzeichnet Aktionen. Auf hellen Flächen stehen `--ink` und `--muted` für Haupt- und Begleittext. Farbverläufe dienen als Kontrastschicht über bestehenden Fotos.
- **Schrift.** Inter ist die lokale Schrift für Hero, Fließtext und Bedienung. Barlow Condensed zeichnet Abschnitts- und Kartenüberschriften aus. `--type-hero`, `--type-section`, `--type-subhead`, `--type-card` und `--type-body` skalieren mit dem Viewport. Eyebrow, Caption und Aktionen haben feste Rollen und eigene Tokens. Der Hero hat eine kleinere Staffel für schmale Smartphones.
- **Raster.** Der Inhaltscontainer ist höchstens 1220 px breit. Seine Seitenabstände reichen von 20 bis 46 px, Abschnittsabstände von 72 bis 116 px und Standardabstände im Kartenraster von 15 bis 24 px. Header und Hero behalten ihre breiteren Rahmen. Bei 1100/1060 px verdichten sich Header und Raster, bei 1000 px klappt die Navigation um. Bei 800 px werden zweispaltige Inhaltsbereiche einspaltig. Bei 600 px stehen die Trainingskarten untereinander. 520 und 380 px steuern Details für schmale Geräte.
- **Flächen und Bilder.** Standardradien sind 8 px für Bedienelemente und 12 px für Bildrahmen und Panels. Der Kartenschatten dient als Interaktionssignal. Fotos behalten ihre vorhandenen Ausschnitte. Das Hero-Bild wird mit hoher Priorität geladen. Inhaltsbilder nutzen native Lazy-Loading-Attribute und intrinsische Abmessungen.

### Motion

`src/styles/motion.css` definiert `data-reveal="fade|up|left|right"`. Die Richtungen bezeichnen die Bewegung zum Ziel. Geschwister können per `--reveal-order` mit Werten von 0 bis 3 gestaffelt werden. Interaktionen dauern 180 ms, Standardübergänge 350 ms und Scroll-Reveals 600 ms. Verschiebung und Staffelung betragen 24 px bzw. 80 ms. Gemeinsames Easing ist `cubic-bezier(0.22, 1, 0.36, 1)`.

Der Observer erfasst Elemente unterhalb des sichtbaren Bereichs. Nach der ersten Überschneidung endet die Beobachtung. Die Basisdarstellung ist sichtbar. Bei reduzierter Bewegung bleiben Inhalte statisch, und Sprunglinks scrollen direkt. Als Beispiele dienen das Vereinsfoto und die drei Trainingsbilder. Texte und Aktionen sind sofort verfügbar.

### Spätere Designvorschläge

Weitere Bildkompositionen oder Motion-Einsätze werden als eigene Entwürfe beurteilt. Die Standards oben bilden den Ausgangspunkt dafür.

### Was uns auszeichnet

Der Kompetenzabschnitt steht direkt nach der Vereinsvorstellung. Sein zweigeteiltes Raster stellt Einführung und typografisch offene Stärkenbereiche gegenüber. Sportliche Erfahrung, pädagogische Kompetenz, ehrenamtliches Engagement sowie Offenheit und Entwicklung stehen gleichwertig nebeneinander. Persönliche Wettkampferfahrungen werden nicht als Vereinserfolge ausgegeben; Presseartikel, Familienchroniken und unbelegte Jahreszahlen sind nicht Teil dieses Abschnitts.

## Lokaler Browserstart und Dateisystem-URLs

Die statische Ausgabe ist für den Abruf über HTTP bestimmt. Beim direkten Öffnen von `dist/index.html` mit `file:///` interpretiert Firefox root-relative Pfade wie `/images/finalkampf-wide.webp` und `/fonts/inter/latin.woff2` als Dateien am Dateisystem-Root. Das erklärt Meldungen aus einem Datei-URL-Aufruf, aber nicht automatisch einen Sicherheitsfehler unter `http://localhost:4321`. Im aktuellen Chromium-Lauf über HTTP wurden Entwicklungsserver (`127.0.0.1:4321`) und Produktionsvorschau (`127.0.0.1:4391`) getrennt geladen und neu geladen: keine Konsolenfehler oder fehlgeschlagenen Requests, keine `file:///`-Referenzen in den Projektquellen. `footer.webp` antwortete erst mit `200` und beim erneuten Abruf mit `304` zur Cache-Validierung; beides war erwartungsgemäß. Firefox ließ sich hier nicht starten: `/usr/bin/firefox` ist nur ein Wrapper für `/snap/bin/firefox`, und die Snap-Installation fehlt. Der im manuellen Firefox-Screenshot beobachtete HTTP-Sicherheitsfehler ist damit noch nicht reproduziert oder abschließend erklärt.
