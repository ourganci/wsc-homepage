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

`.container` ist zentriert und maximal 1220 px breit. `--gutter` begrenzt den seitlichen Abstand auf `clamp(20px, 4vw, 46px)`. Der vorhandene globale `.section`-Abstand verwendet `--section-space` mit `clamp(72px, 8vw, 116px)`. Die Startseite verwendet an ihren Abschnitten eigene Außenabstände. Die Rollen vereinheitlichen die inneren Abstände und Schreibhierarchie.

## Aktionen und Textlinks

| Button | Klassen |
|---|---|
| Primary, Navy gefüllt und weißer Text | `.btn.btn-standard.btn-primary` |
| Secondary, transparent mit Navy-Rahmen und Navy-Text | `.btn.btn-standard.btn-secondary` |
| Primary Light, weiß gefüllt und Navy-Text | `.btn.btn-standard.btn-white` |
| Outline Light, transparent mit weißem Rahmen und weißem Text | `.btn.btn-standard.btn-outline` |

`.btn-standard` verwendet Inter 16 px mit Gewicht 600 und Zeilenhöhe 20 px, mindestens 48 px Höhe, 13 px vertikales und 16–24 px horizontales Padding, einen 1-px-Rahmen und 6 px Radius. Text und 18-px-SVG stehen mit 12 px Abstand zentriert in einer Flex-Zeile. Die Komponente bestimmt die Breite und Anordnung. Normal, Hover, Fokus und Active sind ohne Unterstreichung. Hover und Active verwenden pro Variante dieselbe Hintergrundänderung. Der Tastaturfokus setzt eine 2-px-Kontur mit 3 px Abstand in Navy beziehungsweise Weiß auf dunklem Hintergrund. Bei Reduced Motion entfällt die Farbtransition.

Textlinks verwenden die globale Ankergrundlage mit geerbter Farbe. Im Kontext können sie eine Unterstreichung erhalten, etwa FAQ-Links. Die globale Tastaturkontur für Links und Buttons verwendet 2 px in der aktuellen Textfarbe und 4 px Abstand. Bestehende Spezialregeln können die Kontur an ihren Hintergrund anpassen.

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
`.btn-secondary`. Die vorhandenen Reveal- und Reduced-Motion-Regeln gelten auch hier.

- Pflichtfelder sind `id`, `eyebrow`, `title` und `primary`.
- Optional sind `description`, `secondary` und `secondaryNote`. Der Begleittext
  erscheint nur mit einer sekundären Aktion.
- Aktionen haben `label`, `href` und optional `icon` (`mail` oder `external`).
  Beide Links füllen dieselbe Aktionsbreite und verwenden die globalen Buttonmaße.

Startseite und Trainingsseite verwenden die Komponente über
`TrialTrainingCTA.astro`. Vereins- und Wettkampfseite binden sie mit einer
einzelnen Aktion direkt ein. Das Kontaktlayout behält seine bestehende
Implementierung.

Reguläre Abschnittseinleitungen beginnen oben links am gemeinsamen Container.
Eyebrow, Titel und optionaler Untertitel stehen in `.section-intro` untereinander
mit dem globalen Abstand. Breakpoints dürfen das Inhaltsraster verändern. Die
Reihenfolge und Ausrichtung der Einleitung gelten bei jeder Breite.
Individuelle Inhaltslayouts bleiben möglich. Reguläre abschließende CTAs
verwenden `SectionCTA.astro`.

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
