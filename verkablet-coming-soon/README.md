# Verkablet – Coming soon

Platzhalter-Landingpage für Verkablet. Das Logo besteht aus animierten Punkten und reagiert auf die Maus; ein Klick löst eine Druckwelle aus.

Reines HTML, CSS und JavaScript – kein Build-Schritt, keine Abhängigkeiten.

## Dateien

| Datei | Inhalt |
|---|---|
| `index.html` | Seitenaufbau |
| `style.css` | Farben, Schrift, Layout |
| `script.js` | Punktraster und Animation, Einstellungen oben in `CONFIG` |
| `assets/verkablet-logo.svg` | Logo (auch als Favicon) |
| `assets/coming-soon.svg` | «Coming soon» als Vektor |

## Lokal ansehen

`index.html` im Browser öffnen.

## Online stellen mit GitHub Pages

1. Neues Repository auf GitHub anlegen und diese Dateien hochladen.
2. Im Repository: **Settings → Pages**.
3. Bei **Source** «Deploy from a branch» wählen, Branch `main`, Ordner `/ (root)`, speichern.
4. Nach ca. einer Minute ist die Seite unter `https://<benutzername>.github.io/<repo-name>/` erreichbar.

## Schrift

«Coming soon» ist als Vektor direkt in `index.html` eingebettet (Original: `assets/coming-soon.svg`). Es wird also keine Webschrift geladen.

## Anpassen

In `script.js` oben im Block `CONFIG`:

- `effekt`: `'Abstossen'`, `'Linse'` oder `'Pixel'`
- `raster`: Punktabstand in px
- `variation`: Unterschied der Punktgrössen
- `traegheit`: wie lange die Punkte nach der Maus nachschweben
- `radius`: Wirkungsbereich der Maus
- `punktfarbe`, `akzent`: Farben

Hintergrund- und Textfarbe stehen oben in `style.css`.
