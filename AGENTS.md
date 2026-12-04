# Hinweise für Coding-Agents

## Design
Vor jeder Arbeit an Layout, Farben, Schrift oder Komponenten `design-system/README.md` lesen.
- Farben, Abstände, Radien, Schatten nur über die Variablen aus `design-system/tokens.css` (Quelle: `design-system/tokens.json`).
- Das Website-CSS liegt seit dem Redesign in `src/styles/global.css`; die Tokens bleiben die Quelle.
- Amber ist der einzige Akzent. Keine zweite Signalfarbe.
- Schrift ist **Lexend** (SIL OFL 1.1), lokal ausgeliefert: `css/lexend.css` plus `css/lexend-var.woff2` (Lizenz: `css/OFL-Lexend.txt`), eingebunden über `design-system/tokens.css`; Vite bündelt die Datei in den Build. Keine Requests an Adobe Fonts/Typekit, Google Fonts oder andere Schrift-CDNs. Sofia Pro ist kommerziell und darf weder eingebunden noch ins Repo gelegt werden. Lexend hat keine echte Kursive: kein `font-style: italic`.
- Zweite Stimme ist System-Monospace für Labels, Metadaten und Logbuch. Kein zusätzlicher Webfont.
- Texte auf Deutsch, Du-Form, ohne Emoji. Details im Abschnitt „Content fundamentals“ des Design-System-README.
- Motion: native CSS Scroll-Driven Animations und View Transitions, immer mit `prefers-reduced-motion`. Keine Animation ohne erzählerische Aufgabe.
- Lichtpunkt (Amber-Schein folgt dem Zeiger, wie in der Kommandozentrale): `src/scripts/glow.ts` + Abschnitt „Lichtpunkt“ in `global.css`. Seitenweit, über Fotos gedämpft, über Footer und Dialogen aus (`LIGHT_ZONES`; im Markup per `data-licht="weich"` oder `data-licht="aus"` steuerbar). Karten (`.case-card`, `.artifact`, `.lab-card`, `.station-card`, `.contact-panel`) bekommen zusätzlich einen eigenen Schein; neue Kartentypen in `glow.ts` und `global.css` ergänzen. Nur bei Maus/Stift, nie auf Touch.

## Inhalt und Ehrlichkeit
- **Neues Projekt aufnehmen: zuerst [`docs/NEUES-PROJEKT.md`](docs/NEUES-PROJEKT.md) lesen** (Fallakte oder Lab, Frontmatter, Zahlenstellen, Prüfung).
- Ein Fall = eine Datei in `src/content/projekte/<slug>.md`; Schema in `src/content.config.ts`.
- Jede Fallkarte trägt ein Badge: `verantwortet`, `ki` oder `nachbau`. Keine Karte ohne ehrliche Zuordnung.
- Keine Code-Autorenschaft behaupten, die nicht stimmt. Rollen, KI-Anteil und Grenzen stehen in `limit`.
- Forks und Nachbauten nur als Lernprojekt, nie als eigene Arbeit.
- Galerie: `npm run gallery`; Aktivität: `npm run activity`. Der Build ruft beides auf.
- Der CV liegt in `public/cv/Samuel-Seelig-Lebenslauf.pdf` und wird **erzeugt**, nicht gepflegt: `npm run cv` baut `src/pages/cv/print.astro` (A4, Lexend, Tokens aus `design-system/tokens.css`) über Chrome und prüft Seitenzahl, Überlauf und Fußzeilen-Überdeckung. Inhalte stehen in `src/data/cv.ts` (Kenntnisse, Sprachen, Engagement — dieselbe Quelle wie `/ueber/`) und in den `cv:`-Blöcken der Fallakten. Nie direkt im PDF ändern; nie zweite Listen anlegen.
- Hero-Clip der Startseite: `public/video/hero.mp4` (9 s, 1280×720, 6 MB), gesteuert von `src/scripts/hero-video.ts`. Lädt erst nach dem Seitenaufbau, nur ab 700 px Breite, nie bei reduzierter Bewegung oder Datensparmodus; pausiert außerhalb des Sichtbereichs. Das Standbild darunter bleibt die Grundlage.
- Bilder: `public/img/` (Galerie in `gallery/<Kategorie>/`, Favoriten in `featured/`), ausgeliefert vom selben Worker, kein externer Bilddienst. `/img/*` ist ein Jahr `immutable` gecacht: ersetzte Bilder immer neu benennen. Fotoleiste der Startseite: Ordner `src/assets/fotoleiste/` (Dateiname steuert Reihenfolge, Beschriftung und Ausschnitt, siehe `LIESMICH.md` dort; von Astro optimiert, daher nicht vom Ein-Jahres-Cache betroffen).

## Betrieb und Doku
- Astro 7, statischer Build nach `dist/`. `npm run build`, `npm run preview`.
- Hosting: Cloudflare Workers mit Static Assets (`wrangler.jsonc`, `src/worker.ts` für die www-Umleitung). Live seit 04.12.2026; GitHub Pages ist abgeschaltet. Push auf `main` baut und deployt automatisch (Workers Builds). Details: `docs/RECHT-UND-HOSTING.md`, Abschnitt 8.
- Alte URLs werden über `public/_redirects` umgeleitet. `public/_headers` setzt Security- und Cache-Header.
- `legacy/` ist Archiv und wird nicht deployed. Die alte `CNAME`-Datei liegt dort.
- Die Datenschutzerklärung nennt Cloudflare. Beim Wechsel des Hosts Text und Betrieb gemeinsam aktualisieren.
- Was bisher passiert ist und warum: [`docs/PROJEKTVERLAUF.md`](docs/PROJEKTVERLAUF.md). Hosting und Domain: [`docs/RECHT-UND-HOSTING.md`](docs/RECHT-UND-HOSTING.md).
