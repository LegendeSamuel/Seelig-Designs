# Hinweise für Coding-Agents

## Design
Vor jeder Arbeit an Layout, Farben, Schrift oder Komponenten `design-system/README.md` lesen.
- Farben, Abstände, Radien, Schatten nur über die Variablen aus `design-system/tokens.css` (Quelle: `design-system/tokens.json`).
- Komponenten-Klassen und Verhalten: `design-system/components/<Name>/README.md` und `components/bundle.css`.
- Texte auf Deutsch, Du-Form, ohne Emoji. Details im Abschnitt „Content fundamentals“ des Design-System-README.
- Schrift ist **Lexend** (SIL OFL 1.1), lokal ausgeliefert: `css/lexend.css` plus `css/lexend-var.woff2` (Lizenz: `css/OFL-Lexend.txt`). Keine Requests an Adobe Fonts/Typekit, Google Fonts oder andere Schrift-CDNs. Sofia Pro ist kommerziell und darf weder eingebunden noch ins Repo gelegt werden.

## Betrieb und Doku
- Hosting: GitHub Pages aus `main`, Root-Ordner, kein Build. Die Datei `CNAME` (`seelig-designs.eu`) nicht löschen.
- DNS liegt bei Cloudflare, Domain und Mail bei IONOS. Aufbau: [`docs/RECHT-UND-HOSTING.md`](docs/RECHT-UND-HOSTING.md), Abschnitt 8.
- Was bisher passiert ist und warum: [`docs/PROJEKTVERLAUF.md`](docs/PROJEKTVERLAUF.md).
