# Designsystem der WSC-Homepage

Die konsolidierten Inhaltsrollen sind auf den regulären Startseitenabschnitten im Einsatz. Die gemeinsame PageIntro-Komponente nutzt die zentrale Seitentitelrolle mit ihren bisherigen Maßen. Weitere Fachseiten behalten bis zur jeweiligen visuellen Freigabe ihre vorhandenen Stilregeln. Farben, Schriften und Maße kommen aus [tokens.css](../src/styles/tokens.css), Rollen aus [typography.css](../src/styles/typography.css) und der Button-Standard aus [buttons.css](../src/styles/buttons.css).

## Palette und Schriften

| Verwendung | Tokens |
|---|---|
| Hauptfarbe und Interaktion | `--navy` #05164d, `--navy2` #071c5e, `--navy-brand` #102a50 |
| Akzente | `--blue` #2457c5, `--blue-bright` #477df4 |
| Lesetext | `--ink` #172033, `--muted` #64748b |
| Flächen und Trennlinien | `--white` #fff, `--off` #f7f9fc, `--off-blue` #f0f5ff, `--neutral-panel` #d3ddec, `--line` #e7edf4 |

Inter ist die lokal geladene Schrift für Lesetext und Aktionen (`--font-body`). Barlow Condensed ist die lokal geladene Überschriftenschrift (`--font-display`).

## Inhaltsrollen

| Rolle | Klasse | Größe | Gewicht und Zeilenhöhe | Schriftbild |
|---|---|---|---|---|
| Eyebrow | `.section-intro > .eyebrow` | `--type-eyebrow`, 11 px | 800 / 1,5 | Inter, Versalien, `.17em`, Linie 23 × 2 px mit 11 px Abstand |
| Abschnittstitel | `.section-title` | `--type-section-title`, siehe unten | 800 / 0,9 | Barlow Condensed, Versalien, `-.025em` |
| Untertitel | `.section-subtitle` | `clamp(2rem, 2.5vw, 2.25rem)` | 800 / 1 | Barlow Condensed, Versalien, normales Letterspacing, 14 px Abstand nach unten |
| Einleitung | `.section-lead` | `clamp(1.125rem, 1rem + .35vw, 1.375rem)` | 400 / 1,5 | Inter, normale Schreibweise und normales Letterspacing |
| Beschreibung | `.section-description` | `clamp(1rem, .95rem + .25vw, 1.125rem)` | 400 / 1,6 | Inter, normale Schreibweise und normales Letterspacing |
| Seitentitel | `.page-title` oder `.page-intro h1` | `clamp(2.75rem, 6vw, 4.5rem)` | 800 / 0,98 | Barlow Condensed, Versalien, normales Letterspacing, `.35rem` Abstand nach oben |

Der Abschnittstitel übernimmt die Skala der bisherigen Karussell-Überschrift. Über 1100 px gilt `clamp(2.5rem, 5.2vw, 4.5rem)`, bis 1100 px `clamp(2.5rem, 5vw, 4rem)`, bis 800 px `clamp(2.4rem, 5vw, 3.4rem)` und bis 600 px `clamp(2.35rem, 9.5vw, 3.35rem)`.

Eine reguläre `.section-intro` stellt Eyebrow, Abschnittstitel und Einleitung oder Beschreibung in dieser Reihenfolge linksbündig untereinander. Der Inhalt folgt danach. `--section-intro-gap` setzt 12 px Abstand innerhalb der Einleitung. Lead und Beschreibung sind über `--section-copy-width` auf 720 px begrenzt. Der CTA kann den Aktionsblock auf breiten Viewports neben der Einleitung anordnen. Seine Beschreibung bleibt unter dem Titel.

`.container` ist zentriert und maximal 1220 px breit. `--gutter` begrenzt den seitlichen Abstand auf `clamp(20px, 4vw, 46px)`. Vertikale Außenabstände setzt jeweils der äußere Abschnitt. Der Inhaltscontainer steuert die Breite und den seitlichen Abstand.

| Variante | Klasse | Abstand pro Seite | Einsatz |
| --- | --- | --- | --- |
| Standard | `.section` | `--section-space: clamp(40px, 5vw, 80px)` | Reguläre Inhaltsabschnitte einschließlich Sponsoren, Kontakt und Rechtsseiten |
| Kompakt | `.section.section--compact` | `--section-space-compact: clamp(32px, 3.5vw, 56px)` | Eigenständige Aufrufe für Probetraining, Mitgliedschaft und vergleichbare Aktionen |

Der Startseiten-Hero nutzt weiterhin seine vom Viewport und Bildaufbau abhängigen Abstände. Navigation und Footer verwenden ihre eigenen Layoutregeln. Der Sponsoring-Aufruf gehört zum Sponsorenabschnitt und hat nur einen inneren Abstand zur Kartenliste. Innerhalb von Überschriftenblöcken, Karten, Grids und dem Karussell gelten die jeweiligen Komponentenabstände.

## Aktionen und Textlinks

| Button | Klassen |
|---|---|
| Primary, Navy gefüllt und weißer Text | `.btn.btn-standard.btn-primary` |
| Secondary, transparent mit Navy-Rahmen und Navy-Text | `.btn.btn-standard.btn-secondary` |
| Primary Light, weiß gefüllt und Navy-Text | `.btn.btn-standard.btn-white` |
| Outline Light, transparent mit weißem Rahmen und weißem Text | `.btn.btn-standard.btn-outline` |

`.btn-standard` verwendet Inter 16 px mit Gewicht 600 und Zeilenhöhe 20 px, mindestens 48 px Höhe, 13 px vertikales und 16–24 px horizontales Padding, einen 1-px-Rahmen und 6 px Radius. Text und 18-px-SVG stehen mit 12 px Abstand zentriert in einer Flex-Zeile. Die Komponente bestimmt die Breite und Anordnung. Normal, Hover, Fokus und Active sind ohne Unterstreichung. Hover und Active verwenden pro Variante dieselbe Hintergrundänderung. Der Tastaturfokus setzt eine 2-px-Kontur mit 3 px Abstand in Navy beziehungsweise Weiß auf dunklem Hintergrund. Bei Reduced Motion entfällt die Farbtransition.

Textlinks verwenden die globale Ankergrundlage mit geerbter Farbe. Im Kontext können sie eine Unterstreichung erhalten, etwa FAQ-Links. Die globale Tastaturkontur für Links und Buttons verwendet 2 px in der aktuellen Textfarbe und 4 px Abstand. Bestehende Spezialregeln können die Kontur an ihren Hintergrund anpassen.

## Kennzeichnung KI-generierter Bildinhalte

Die folgende Zuordnung gilt für veröffentlichte Bildmotive des WSC Mainz. Die Klassifizierung beschreibt die Herkunft des Motivs. Sie gilt auch für Zuschnitte, konvertierte Dateien und responsive Varianten desselben Motivs.

| Klassifizierung | Verbindliche Darstellung |
|---|---|
| `GENERATED` | Offizielles EU-SVG **AI GENERATED**, Alternativtext „KI-generiert“ |
| `MODIFIED` | Offizielles EU-SVG **AI MODIFIED**, Alternativtext „KI-bearbeitet“ |
| `ORIGINAL` | Keine KI-Kennzeichnung |
| `BRAND` | Keine KI-Kennzeichnung |
| `UI_ICON` | Keine KI-Kennzeichnung |
| `UNKNOWN` | Herkunft vor Veröffentlichung fachlich klären |

Das historische Finalkampffoto `finalkampf.jpg` ist ein Vereinsoriginal. Seine nach links mit KI erweiterten Breitfassungen `finalkampf-wide.png` und `finalkampf-wide.webp` zählen als `MODIFIED`. Die Website zeigt die WebP-Fassung im Hero.

### Symbol, Kontrast und Größe

Die offiziellen [EU-SVG-Symbole](https://digital-strategy.ec.europa.eu/en/policies/eu-icons-labelling-ai-generated-content) liegen in `public/icons/ai/`. Für die Bildkennzeichnung werden bevorzugt die unveränderten halbtransparenten Fassungen verwendet. Auf dunklen oder wechselnden Bildpartien eignet sich die weiße Fassung mit dunkler Schrift, auf hellen Bildpartien die schwarze Fassung mit weißer Schrift. Entscheidend ist der Kontrast am tatsächlich eingeblendeten Bildausschnitt. Interne SVG-Transparenz, Farben, Schrift und Seitenverhältnis bleiben erhalten. Reicht der Kontrast auf einer konkreten Bildfläche nicht aus, kann nach Prüfung die passende offizielle deckende Fassung eingesetzt werden.

Die sichtbare Markierung ist ungefähr 22 px hoch. Der gerenderte SVG-Rahmen ist 46 px hoch, da die offizielle Datei einen Schutzraum enthält. Die Breite ergibt sich aus dem originalen Seitenverhältnis. Der sichtbare Abstand beträgt in der Standardposition ungefähr 12 bis 16 px zum Bildrand. Die Kennzeichnung bleibt dauerhaft sichtbar und nutzt weder zusätzliche Hintergründe, Rahmen oder Schatten noch Hover, Klick oder Animation. Die SVG-Bilder haben die deutschen Alternativtexte aus der Tabelle. Aussagekräftige Alternativtexte der Fotos bleiben separat erhalten.

### Einbindung

`src/components/AIImageLabel.astro` wird als Geschwisterelement des Fotos innerhalb seines positionierten Bildrahmens eingebunden. Für Hintergrundbilder ist die Kennzeichnung ein Element im sichtbaren Bereich dieses Hintergrunds. Die absolute Positionierung bindet das Label an den Rahmen und hält es unabhängig von `object-fit` und `object-position`.

```astro
<AIImageLabel type="generated" />
<AIImageLabel type="modified" />
<AIImageLabel type="generated" tone="black" />
```

| Einbindung | Position |
|---|---|
| Hero, Startseitenkarten und Trainingsangebote | Rechts unten im Bildrahmen |
| Ringsport-Karussell | Rechts oben auf jeder Karte. Die erste Karte nutzt die schwarze Fassung. `id` und `aria-describedby` verknüpfen die deutsche Kennzeichnung mit der interaktiven Karte. |
| Vereinseinführung | Rechts oben, oberhalb der Bildunterschrift am unteren Rand |
| Footer-Hintergrund | Links im Footer-Abschluss, im vorhandenen Bereich für den Bildhinweis |

Ein mehrfach eingesetztes Motiv wird an jedem sichtbaren Verwendungsort einmal gekennzeichnet. Bei Einbindung der Komponente das unmarkierte Bildasset verwenden. Bereits eingebrannte Labels und zusätzliche Textbeschriftungen würden die Kennzeichnung duplizieren. Die bisherigen `-ki.svg`-Varianten bleiben im Bildordner erhalten. Originaldateien und vorhandene Herkunftsmetadaten wie C2PA, IPTC, XMP und EXIF bleiben erhalten. Die UI-Kennzeichnung schreibt keine Metadaten um.

## Bestehende Ausnahmen

Der Hero, der Header, gestaffelte Karussellkarten samt Navigation, Layouts von Trainerprofil und Trainingsplan sowie die Rechtstexte besitzen eigene Anforderungen. Die globalen Rollen stehen für reguläre Inhalte bereit. Für Altbestand gelten bis zur Einzelabnahme weiterhin die vorhandenen `.h2`- und nicht aktivierten `.btn`-Stile.

## Abschnitt mit Handlungsaufforderung

`SectionCTA.astro` verwaltet den hellblauen Hintergrund, die Abschnittsabstände und
das Raster mit Text und Aktionen. Unter 1024 px stehen beide Bereiche
linksbündig untereinander. Ab 1024 px stehen sie nebeneinander und sind
vertikal zueinander zentriert. Der Aktionsblock ist bis zu 312 px breit und
passt sich auf schmaleren Flächen der verfügbaren Breite an. Die Komponente
nutzt `.section-intro`, `.eyebrow`, `.section-title` und `.section-description`
sowie `.btn-standard` mit `.btn-primary` oder
`.btn-secondary`. Beschreibung und Begleittext verwenden auf `--off-blue` den
Texttoken `--ink` und erreichen 14,88:1 Kontrast. Die vorhandenen Reveal- und
Reduced-Motion-Regeln gelten auch hier.

- Pflichtfelder sind `id`, `eyebrow`, `title` und `primary`.
- Optional sind `description`, `secondary` und `secondaryNote`. Der Begleittext
  erscheint nur mit einer sekundären Aktion.
- Aktionen haben `label`, `href` und optional `icon` (`mail` oder `external`).
  Beide Links füllen dieselbe Aktionsbreite und verwenden die globalen Buttonmaße.

Startseite und Trainingsseite verwenden die Komponente über
`TrialTrainingCTA.astro`. Vereins- und Wettkampfseite binden sie mit einer
einzelnen Aktion direkt ein. Die Kontaktseite bindet sie mit einer Beschreibung
und den Aktionen für Probetraining und Mitgliedschaft direkt ein.

Reguläre Abschnittseinleitungen beginnen oben links am gemeinsamen Container.
Eyebrow, Titel und optionaler Untertitel stehen in `.section-intro` untereinander
mit dem globalen Abstand. Breakpoints dürfen das Inhaltsraster verändern. Die
Reihenfolge und Ausrichtung der Einleitung gelten bei jeder Breite.
Individuelle Inhaltslayouts bleiben möglich. Reguläre abschließende CTAs
verwenden `SectionCTA.astro`.

## Header und Navigation

Der weiße Header verwendet einen eigenen Container bis 1500 px und behält die
Wort-Bild-Marke mit Wappen, Trennlinie, Vereinsname und Zusatz bei. Die Höhe
beträgt bis 520 px 70 px, bis 800 px 76 px und darüber 98 px. Ab 1200 px sind
die Desktop-Navigation und der Mitgliedschaftsbutton sichtbar. Bei 1200 px
benötigen Wort-Bild-Marke, Navigationslinks, Button und Mindestabstände zusammen
rund 992 px im 1104 px breiten Container. Die Schriftgrößen der Navigation
steigen im Desktopbereich von 16 auf 18 px.

Unter 1200 px öffnet der 44 px große Menübutton ein vollbreites weißes Dropdown
mit Zeilen von mindestens 44 px Höhe. Der Inhalt beginnt an der Headerkante
und ist auf `--section-copy-width` begrenzt. `aria-current="page"` markiert
die aktuelle Seite. Auf dem Desktop liegt die Markierung unter dem Link,
im Dropdown am linken Zeilenrand. Beide Mitgliedschaftsbuttons verwenden
`.btn.btn-standard.btn-primary`. Im Dropdown beträgt die Buttonbreite
höchstens 312 px.

Der Menübutton hat eine zugängliche Beschriftung, verweist mit `aria-controls`
auf die Navigation und meldet ihren Zustand über `aria-expanded`. Das geschlossene
Dropdown ist aus der Fokusreihenfolge entfernt. Beim Öffnen erhält der erste
Menülink den Fokus. Das geöffnete Menü hält den Fokus im Header und lässt sich
bei geringer Höhe separat scrollen. Ein Backdrop aus `--navy` mit 28 Prozent
Deckkraft dunkelt den Seiteninhalt ab. Der Hintergrund ist währenddessen für
Klicks, Tastatur und Scrollen gesperrt. Escape, Schließen-Button und ein Klick
auf den Backdrop schließen das Menü und geben den Fokus an den Menübutton
zurück. Die Seitenposition bleibt dabei erhalten. Beim Wechsel zur Desktopbreite
wird der Menüzustand zurückgesetzt. Ohne JavaScript bleiben die Links im Header
sichtbar.

### Abschluss VISUAL-08

V08-F01 bis V08-F25 sind abgeschlossen und manuell visuell abgenommen. Die
optionalen Findings V08-FIX-01 und V08-FIX-02 wurden bewusst von der Umsetzung
ausgenommen.

## Rechtsseiten

`LegalLayout.astro` ist der einzige verbindliche Layoutstandard für Rechtsseiten.
Impressum und Datenschutzerklärung verwenden denselben Layoutzweig. Die bisherige
`editorial`-Umschaltung und die zugehörigen `.legal-page`-Sonderregeln wurden
mit der Migration entfernt.

Der kurze Navy-Einstieg verwendet die helle Eyebrow und den weißen globalen
Seitentitel. Der weiße Rechtsinhalt beginnt an derselben Containerkante und bleibt
auf `--section-copy-width` begrenzt. Einstieg und Rechtsinhalt verwenden je den
Standardabstand `--section-space`. Zwischen
Rechtsabschnitten gilt `--grid-gap`, innerhalb eines Abschnitts
`--section-intro-gap`.

Zwischenüberschriften verwenden Barlow Condensed und die globalen Größen für
Untertitel und Kartentitel unter Wahrung der Schreibweise. In schmalen
Lesespalten begrenzt die Spaltenbreite die H2-Größe. Der Inter-Fließtext
folgt der Beschreibungsskala und verwendet `--ink`. Textlinks sind unterstrichen,
verwenden `--blue` und wechseln bei Hover auf `--navy`. Der Tastaturfokus folgt
der globalen Kontur. Lange Inhalte und Links können an schmalen Viewports umbrechen.

### Abschluss VISUAL-06

Das Impressum wurde manuell visuell abgenommen. Der Status gilt für jede ID
der jeweiligen Befundgruppe.

| Findings | Status | Abgenommener Stand |
|---|---|---|
| V06-F01–F03 | PASS | Kompakter Navy-Einstieg mit heller Eyebrow, weißem Seitentitel und gemeinsamer linker Inhaltskante. |
| V06-F04–F07 | PASS | Einspaltiger Rechtsinhalt bis 720 px, Zwischenüberschriften in der ursprünglichen Schreibweise und abgestufte globale Abstände. |
| V06-F08–F09 | PASS | Unterstrichene, umbrechbare Textlinks für Telefon und E-Mail mit geprüften Zielen, Hover und Tastaturfokus. |
| V06-F10 | PASS | Gemeinsames Rechtslayout für Impressum und VISUAL-07. Die bisherige Datenschutzdarstellung blieb bei 320, 768, 1440 und 1920 px pixelgleich. |
| V06-F11–F15 | PASS | Globale Farb- und Typografierollen, semantische Überschriften und unveränderte Rechtsangaben. Die gemessenen Textkontraste erfüllen WCAG AA. |

### Abschluss VISUAL-07

Die Datenschutzerklärung wurde manuell visuell abgenommen. Der Status gilt für
jede ID der jeweiligen Befundgruppe.

| Findings | Status | Abgenommener Stand |
|---|---|---|
| V07-F01–F05 | PASS | Gemeinsames Rechtslayout mit kompaktem Navy-Einstieg, globaler H1, durchgehender linker Inhaltskante und maximal 720 px Lesebreite. |
| V07-F06–F10 | PASS | Globale Schriftrollen und abgestufte Abstände für Überschriften, Fließtext und Listen. Unterstrichene Textlinks mit geprüftem Hover und Tastaturfokus. |
| V07-F11–F12 | PASS | Der vollständige rechtliche Inhalt ist unverändert. Alle vier Linkziele einschließlich des PDF-Verweises wurden geprüft. |
| V07-F13 | PASS | Alter Layoutzweig, Umschaltung und redundante Regeln entfernt. |
| V07-F14–F15 | PASS | Darstellung bei 14 Breiten von 320 bis 1920 px geprüft. Gemessene Textkontraste erfüllen WCAG AA. |
| V07-F16 | PASS | Impressum bei allen 14 Breiten pixelgleich zum abgenommenen Stand. Root- und Pages-Build sowie technische Prüfungen erfolgreich. |

## Kontaktseite

Der Seiteneinstieg enthält Eyebrow, H1 und Einleitung auf `--navy`.
Die H1 verwendet `--white`, die Einleitung `--neutral-panel` und die Eyebrow die
globale helle Variante. Auf dem weißen Kontaktbereich verwenden die Anschriften
`--ink` mit der globalen Beschreibungsrolle. Beide Bereiche teilen dieselbe
linke Inhaltskante und verwenden je den Standardabstand `--section-space`.

Vereinsanschrift und Trainingsort stehen ab 1024 px nebeneinander. Bis 600 px
füllen die drei Kontaktaktionen jeweils die verfügbare Breite bis maximal 312 px.
Darüber sind die Aktionen kompakt und die Links des Trainingsorts können
nebeneinander stehen. Es gelten die globalen Maße von `.btn-standard` und die
Variante `.btn-secondary`. Der gemeinsame CTA für Probetraining und Mitgliedschaft
folgt auf die Kontaktinformationen.

### Abschluss VISUAL-05

V05-F01 bis V05-F22 sind gemeinsam mit **PASS** abgeschlossen. Der Auftrag
führt die IDs gesammelt. Die Abschlussprüfung deckt Seiteneinstieg,
Kontaktinformationen, responsive Hierarchie, Linkziele und Tastaturbedienung,
den zentralen CTA, Kontraste und technische Verifikation ab.

| Finding | Status | Abgenommener Stand |
|---|---|---|
| V05-FIX-01 | PASS | Kompakter Navy-Einstieg mit gemeinsamer Inhaltskante. |
| V05-FIX-02 | PASS | Einheitliche Breite und Höhe der drei mobilen Kontaktaktionen. |
| V05-FIX-03 | PASS | Kompakte Abstände aus dem globalen Abschnittsmaß. |
| V05-FIX-04 | PASS | Anschriften in `--ink` auf Weiß mit 16,27:1. |
| V05-FIX-05 | PASS | CTA-Beschreibung und Begleittext auf `--off-blue` erreichen mit `--ink` 14,88:1. Zuvor lagen sie mit `--muted` bei 4,35:1. Startseite, Verein, Training, Wettkampf und Kontakt geprüft. |

## Wettkampfseite

Auf `/wettkampf/` teilen sich Seiteneinstieg und Wettkampfverständnis eine
Inhaltskante. Die H1 verwendet die globale Seitentitelrolle und wird in schmalen
Containern auf die verfügbare Breite begrenzt. Die beiden Sätze bilden eigene
Zeilengruppen. Das Wettkampfverständnis nutzt die Untertitelrolle und die globale
Lesetextbreite.

Der dunkelblaue Nachwuchsbereich verwendet die globalen `.container`- und
`.section`-Maße. Unter 1024 px steht er einspaltig. Die drei Begriffe „Mut.
Ehrgeiz. Respekt.“ laufen nebeneinander und können an den Wortgrenzen umbrechen.
Ab 1024 px stehen sie in drei Zeilen links vom gesamten Textblock und sind
vertikal dazu zentriert. Die Schriftgröße beträgt dort 24 Prozent der linken
Spaltenbreite. Schriftfamilie, Gewicht und Zeilenhöhe stammen aus der
Untertitelrolle. Die horizontalen Trennlinien gehören zum Schmuckelement.

### Abschluss VISUAL-04

Die manuelle Nachprüfung von FIX.2 ist abgeschlossen. Die folgenden IDs sind nach
den Befundgruppen des Auftrags zusammengefasst. Der Status gilt für jede ID in
der Zeile.

| Findings | Status | Abgenommener Stand |
|---|---|---|
| V04-F01–F05, V04-F21–F22 | PASS | Integrierter Seiteneinstieg, gemeinsame Inhaltskante, lesbare Textbreite, abgestufte H1/H2 und responsive Titelumbrüche. |
| V04-F06–F10 | PASS | Dunkelblauer Nachwuchsbereich mit Trennlinien, klarer Hierarchie, inhaltsabhängiger Höhe und zweispaltiger Anordnung ab 1024 px. |
| V04-F11, V04-F24 | PASS | Zentraler CTA mit „Training entdecken“ und Link zur Trainingsseite. Text und Aktionsgruppe sind im breiten Raster vertikal zentriert. |
| V04-F12–F19 | PASS | Globale Inhaltsrollen, Farbtokens, Abstände und Buttons. Redundante lokale Regeln entfernt. Textkontraste im Seiteninhalt erfüllen WCAG AA. Fokus und Reduced Motion geprüft. |
| V04-F20, V04-F23 | PASS | Die ursprüngliche Zeilenhöhe `0.84` bot dem Ä im Schmuckelement zu wenig Platz. Das freigegebene Statement nutzt die globale Untertitel-Zeilenhöhe `1`. Mehrzeilige Titel wurden auf Überlappungen geprüft. |
| V04-FIX-01 | PASS | Großformatiges, spaltenbezogenes und vertikal zentriertes Statement auf dem Desktop. |
| V04-FIX-02 | PASS | Einspaltiger Nachwuchsbereich unter 1024 px, zweispaltig ab 1024 px. |
| V04-FIX-03 | PASS | Drei Begriffe mit natürlichem Umbruch auf schmalen Viewports und drei Zeilen auf dem Desktop. |
| V04-FIX-04 | PASS | Zentraler CTA-Wechsel bei 1024 px. Startseite, Verein, Training und Wettkampf mit ihren jeweiligen Texten und Aktionen geprüft. |
| V04-FIX-05 | PASS | Globale Abschnittsabstände und inhaltsabhängige Höhe. |
| VISUAL-04-FIX.2 | PASS | Vergrößertes Desktop-Statement mit 24 Prozent der linken Spaltenbreite. Mobile und Tablet pixelgleich zu FIX.1. Manuell freigegeben. |
