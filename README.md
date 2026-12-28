# README

Zuerst habe ich mit Figma Make ein simples Design im Swiss-Design-Stil erstellt. Anschliessend habe ich anhand der Tutorials ein eigenes WordPress-Theme umgesetzt. Für WordPress habe ich mich vor allem entschieden, weil ich das Portfolio damit stetig erweitern kann.

## Prozessdokumentation

### Kurzbeschreibung

Das Theme bildet das Portfolio von Lorin Zimmermann ab. Inhalte wie Foto-, Video- und Audioprojekte werden im Backend mit Carbon Fields erfasst und im Frontend durch passende Module dargestellt. Ein gemeinsamer Header und Footer bilden den Rahmen der Seiten; Styles und JavaScript ergänzen responsive Layouts und interaktive Elemente.

### Learnings

- Die Trennung von Backend-Konfiguration, Datenaufbereitung und Frontend-Templates erleichtert die Pflege und Erweiterung des Themes.
- Ein modulares Inhaltsmodell ermöglicht es, Seiten flexibel zusammenzustellen, ohne für jede Seite ein eigenes Template zu benötigen.
- Medien brauchen je nach WordPress-Feld eine zusätzliche Aufbereitung: Im Frontend werden zum Beispiel Bild-URLs und Alternativtexte sowie Audio-Datei-URLs benötigt.
- Interaktionen wie Audio-Steuerung und Fotocollage sollten mit dem tatsächlichen Lade- und Wiedergabestatus der Medien umgehen.
- Responsive Darstellung und reduzierte Animationen müssen bei interaktiven Komponenten mitgedacht werden.

### Schwierigkeiten

- WordPress liefert Medienfelder nicht immer in der Form, die ein Frontend-Template benötigt. Die Daten müssen daher vor der Ausgabe passend aufbereitet werden.
- Videos sollen erst nach einer bewussten Aktion geladen werden. Dafür müssen Embed, Vorschaubild und Play-Button miteinander abgestimmt sein.
- Die Audio-Steuerung muss den Zustand des HTML-Audioelements korrekt abbilden, etwa beim Laden der Dauer, beim Springen in der Aufnahme und beim Ende der Wiedergabe.
- Die Fotocollage verändert ihre Anordnung dynamisch und zeigt abhängig von der Bildschirmbreite unterschiedlich viele Bilder. Layout, Shuffle-Aktion und Animation müssen dabei zusammenpassen.

## Struktur

- `backend/`: WordPress- und Carbon-Fields-Konfiguration sowie gemeinsame Helfer
- `frontend/`: Styles, Skripte und Templates für Layouts, Seiten und Module
- `manuals/`: Menü-Anleitung und Checkliste für die Veröffentlichung

## Verfügbare Module

- Startseiten-Hero und „Über mich“
- Seitenüberschrift
- Foto-, Video- und Audioprojekte
- Rechtliche Informationen

## Ressourcen

- [WordPress Theme Handbook](https://developer.wordpress.org/themes/)
- [WordPress Template-Parts](https://developer.wordpress.org/reference/functions/get_template_part/)
- [Carbon Fields Dokumentation](https://docs.carbonfields.net/)
- [MDN: HTMLMediaElement](https://developer.mozilla.org/en-US/docs/Web/API/HTMLMediaElement)
- [MDN: CSS Grid Layout](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout)
