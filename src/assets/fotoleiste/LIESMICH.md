# Fotoleiste auf der Startseite

Jedes Bild in diesem Ordner erscheint in der Fotoleiste auf seelig-designs.eu,
sortiert nach Dateiname. Bild rein = wird gezeigt, Bild raus = verschwindet.

## Dateiname

`01_Beschriftung-Mit-Teilen_oben.jpg`

| Teil | Bedeutung |
|---|---|
| `01_` | Reihenfolge (zweistellig, damit 10 nach 09 kommt) |
| `Beschriftung-Mit-Teilen` | Text unter dem Bild, `-` wird zu ` · ` (z. B. `Hochzeit-Reportage` → „Hochzeit · Reportage“) |
| `_oben` / `_mitte` / `_unten` | optional: welcher Teil im Hochformat-Ausschnitt sichtbar bleibt (Standard: leicht oberhalb der Mitte) |

Erlaubt: `.jpg`, `.jpeg`, `.png`, `.webp`, `.avif`. Keine Umlaute oder Leerzeichen im Namen.

## Hinweise

- Die Karten sind Hochformat (4:5). Querformate werden mittig beschnitten.
- Größe egal: Die Website verkleinert die Bilder beim Bauen automatisch.
- Danach committen und auf `main` pushen, nach etwa einer Minute ist es live.
