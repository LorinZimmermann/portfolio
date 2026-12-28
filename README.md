# Portfolio-Website

## Kurzbeschreibung

Eine minimalistische Portfolio-Website im Swiss-Design-Stil, die als persönliches Archiv für meine Arbeiten dient. Im Mittelpunkt stehen klare Typografie, eine reduzierte Gestaltung und gezielte, dezente Interaktionen.

Das Portfolio präsentiert Foto-, Video- und Audioprojekte und lässt sich laufend erweitern. Das eigens entwickelte WordPress-Theme stellt die Inhalte über passende Module dar. Die Projekte werden im WordPress-Backend mit Carbon Fields erfasst und im Frontend in einem responsiven Layout ausgegeben. Ein gemeinsamer Header und Footer bilden den Rahmen der Seiten; Styles und JavaScript ergänzen das Layout und die Interaktionen.

Auf der Startseite sorgen zwei kleine Interaktionen für Abwechslung:

- Eine Fotocollage ordnet die Bilder dynamisch an.
- Die Schriftart meines Namens wechselt.

## Prozessdokumentation

### 1. Konzeption und Design (15.–21. Oktober)

- Entwurf des ersten Designs und Layouts mit **Figma Make**.
- Entwicklung des visuellen Konzepts: Swiss Design, klare Hierarchie und Weissraum; im Zentrum steht ein übersichtliches Archiv statt visueller Reizüberflutung.
- Konzeption der beiden Mikrointeraktionen auf der Startseite: die dynamische Anordnung der Fotos und der wechselnde Schriftschnitt meines Namens.

### 2. Umsetzung der Module und Systemaufbau (20. Oktober–11. November)

- Entscheidung für **WordPress** als CMS, damit sich Projekte und Inhalte langfristig unkompliziert ergänzen lassen.
- Erarbeitung der Grundlagen mit den vom Studium bereitgestellten **YouTube-Tutorials** und Auswahl der Bausteine für den modularen Aufbau.
- Entwicklung eines eigenen WordPress-Themes mit **Carbon Fields** zur Erfassung der Inhalte.
- Umsetzung und Anpassung des Codes mit **PhpStorm**; **GitHub** dient der Versionsverwaltung.

### 3. Erste Go-Live-Prüfung (11. November)

- Erster Durchgang durch die vom Studium bereitgestellte **Go-Live-Checkliste**, mit besonderem Fokus auf die Sicherheit der Website und mögliche offene Punkte.

### 4. Content-Aufbereitung und Feinschliff (16.–26. November)

- Aufbereitung der Arbeitsproben und Medien für das Web, unter anderem hinsichtlich Dateigrössen, Formaten und Auflösungen.
- Einfügen der Inhalte in WordPress und laufende Anpassung ihrer Darstellung, damit die einzelnen Projekte stimmig ins Gesamtbild und Raster passen.

### 5. Launch

- Abschliessende Sicherheitskontrolle anhand der **Go-Live-Checkliste** vor der Veröffentlichung.

## Learnings

- **Weniger ist mehr:** Klare Strukturen und wenige, gezielt platzierte Interaktionen wirken professionell und zeitlos.
- **Sicherheit früh prüfen:** Die Go-Live-Checkliste half, Sicherheitsaspekte frühzeitig zu berücksichtigen und offene Punkte vor der Veröffentlichung zu erkennen.
- **Content iterativ gestalten:** Wie die Projektmodule im Gesamtbild wirken, zeigt sich oft erst beim Befüllen. Zeit für Anpassungen einzuplanen, ist deshalb wichtig.
- **Daten passend aufbereiten:** Medienfelder in WordPress liefern nicht immer direkt die Daten, die ein Frontend benötigt. Bild-URLs, Alternativtexte und Audio-Datei-URLs müssen für die Ausgabe berücksichtigt werden.

## Schwierigkeiten und Herausforderungen

- **Hosting, WordPress und PhpStorm verbinden:** Die Verbindung zwischen Hosting, WordPress-Installation und Entwicklungsumgebung einzurichten, war eine der grössten technischen Hürden.
- **Dem minimalistischen Konzept treu bleiben:** Trotz der Möglichkeiten von KI-Tools und der schnellen Umsetzung zusätzlicher Ideen den gestalterischen Fokus zu bewahren, erforderte bewusste Entscheidungen.
- **Individuelle Interaktionen umsetzen:** Die dynamische Fotocollage und der Schriftwechsel liessen sich nicht mit Standard-Bordmitteln realisieren und erforderten die Einarbeitung in den Code.
- **Darstellung beim Befüllen anpassen:** Beim Einfügen der Projekte waren wiederholt Anpassungen nötig, damit die Inhalte im Raster optimal und stimmig wirken.
- **Medienzustände berücksichtigen:** Video- und Audiokomponenten müssen unter anderem Lade- und Wiedergabestatus korrekt abbilden. Videos werden erst nach einer bewussten Aktion geladen.

## Verfügbare Module

- Startseiten-Hero und „Über mich“
- Seitenüberschrift
- Foto-, Video- und Audioprojekte
- Rechtliche Informationen

## Projektstruktur

- `backend/`: WordPress- und Carbon-Fields-Konfiguration sowie Helfer
- `frontend/`: Styles, Skripte und Templates für Layouts, Seiten und Module

## Ressourcen und Tools

- **Design:** Figma Make
- **CMS und Inhalte:** WordPress, Carbon Fields
- **Entwicklungsumgebung:** PhpStorm
- **Versionsverwaltung:** GitHub
- **Lernressourcen:** YouTube-Tutorials (bereitgestellt durch das Studium)
- **Sicherheit:** Go-Live-Checkliste (bereitgestellt durch das Studium)
