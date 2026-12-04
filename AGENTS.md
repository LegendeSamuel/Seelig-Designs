# Hinweise für Coding-Agents

## Design
Vor jeder Arbeit an Layout, Farben, Schrift oder Komponenten `design-system/README.md` lesen.
- Farben, Abstände, Radien, Schatten nur über die Variablen aus `design-system/tokens.css` (Quelle: `design-system/tokens.json`).
- Komponenten-Klassen und Verhalten: `design-system/components/<Name>/README.md` und `components/bundle.css`.
- Texte auf Deutsch, Du-Form, ohne Emoji. Details im Abschnitt „Content fundamentals“ des Design-System-README.
- Sofia Pro nur über Adobe Fonts (`use.typekit.net/ycu3fcu.css`) einbinden, nie Schriftdateien ins Repo legen (Lizenz).

## Betrieb und Doku
- Hosting: GitHub Pages aus `main`, Root-Ordner, kein Build. Die Datei `CNAME` (`seelig-designs.eu`) nicht löschen.
- DNS liegt bei Cloudflare, Domain und Mail bei IONOS. Aufbau: [`docs/RECHT-UND-HOSTING.md`](docs/RECHT-UND-HOSTING.md), Abschnitt 8.
- Was bisher passiert ist und warum: [`docs/PROJEKTVERLAUF.md`](docs/PROJEKTVERLAUF.md).
