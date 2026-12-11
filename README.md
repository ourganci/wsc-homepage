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

## Vereinsdaten ergänzen

Trainingszeiten, Trainer, Adresse, Vereinsname und E-Mail werden zentral in `src/data/club.ts` gepflegt. Einträge, die nicht aus dem bereitgestellten Entwurf stammen, sind als Platzhalter markiert. Vor einer Veröffentlichung bitte insbesondere Trainingszeiten, Kontakt, Trainer, Adresse, Impressum und Datenschutz vervollständigen. Es wurden keine echten Vereinsdaten ergänzt oder erfunden.

## Gestaltung und Bild

Designwerte liegen in `src/styles/tokens.css`, die übrigen Regeln in `src/styles/global.css`. Die Abschnitte sind in `src/components/` aufgeteilt. Das unveränderte Originalfoto liegt unter `public/images/finalkampf.jpg`; die dezente Navy-Überlagerung im Hero wird allein per CSS erzeugt. Die Beispielporträts aus dem Entwurf bleiben als klar gekennzeichnete Platzhalter erhalten. Google Fonts werden online geladen; die Seite selbst und das Foto sind lokal verfügbar.
