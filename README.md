# Samuel Seelig — seelig-designs.eu

Persönliche Visitenkarte von Samuel Seelig: Projektmanagement, KI-Automatisierung, Betrieb und Fotografie. Die Seite erzählt drei Kapitel — **Sehen · Führen · Betreiben** — und zeigt in Fallakten, was verantwortet wurde und was nicht.

- **Live (aktuell):** https://seelig-designs.eu/
- **Redesign:** Branch `redesign`, noch nicht auf `main`.

## Stack

- **Astro 7** als statischer Site-Generator, kein Framework im Browser. Gepinnt auf `7.4.1`, weil neuere 7.4.x-Patches Node `>=22.23.4` verlangen (hier läuft `22.23.2`). Die Audit-Warnung betrifft dynamische Tag-Namen und den Node-Adapter; beides wird hier nicht verwendet. Nach einem Node-Update auf `>=22.23.4` Astro auf `>=7.4.7` anheben.
- **Content Collections**: ein Projekt = eine Markdown-Datei.
- **CSS** aus dem bestehenden Design-System (`design-system/tokens.css`), Sofia Pro über Adobe Fonts.
- **Bilder**: Fotografie aus `public/img/gallery`, Hero und Portrait über `astro:assets`.
- **Daten zur Build-Zeit**: Galerie-Manifest und öffentliche GitHub-Aktivität.
- **Hosting-Ziel**: Cloudflare Workers mit Static Assets (`wrangler.jsonc`).

## Projektstruktur

```
src/
├── assets/profil.jpg                  Portrait für Hero und Über
├── components/                        Header, Footer, Fallkarten, Badges …
├── content/projekte/*.md              Eine Datei pro Fall
├── content.config.ts                  Schema der Fallakten
├── data/
│   ├── site.ts                        Name, Kontakt, Navigation, CV
│   ├── lab.ts                         Lab-Karten
│   ├── gallery.json                   generiert von npm run gallery
│   └── activity.json                 generiert von npm run activity
├── layouts/BaseLayout.astro
├── pages/                             /, /arbeiten, /fotografie, /lab, /ueber, /kontakt, Recht
└── styles/global.css                  Layout und Komponenten
public/
├── cv/                                CV als PDF
├── img/                               Fotografie, Logos
├── _headers                           Security- und Cache-Header
├── _redirects                         alte URLs auf neue Struktur
└── robots.txt
legacy/                                Alte Seite als Archiv, wird nicht deployed
design-system/                         Tokens und Markenleitfaden (Referenz)
```

## Lokal starten

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # Galerie + Aktivität + Astro-Build nach dist/
npm run preview    # gebaute Seite ansehen
```

Der Build führt automatisch `npm run gallery` und `npm run activity` aus. Beide Skripte sind idempotent und dürfen jederzeit einzeln laufen.

## Inhalte pflegen

### Neuen Fall anlegen

Ausführliche Anleitung für Menschen und Agenten: [`docs/NEUES-PROJEKT.md`](docs/NEUES-PROJEKT.md). Kurzfassung:

1. Datei `src/content/projekte/<slug>.md` anlegen.
2. Frontmatter ausfüllen:

```yaml
---
title: "Titel des Falls"
short: "Ein Satz, worum es geht."
role: "Was du verantwortet hast"
period: "2026"
year: 2026
metric: "18"
metricLabel: "Projekte in einem gemeinsamen Stand"
badge: "verantwortet"        # verantwortet | ki | nachbau
status: "laufend"
stack: ["Docker", "Git"]
order: 5
featured: false
cover: "console"             # workflow | chart | pdf | console | server | crystal | weather
limit: "Was du nicht behauptest."
link: "https://…"            # optional
linkLabel: "Live ansehen"    # optional
---
```

3. Im Body die Abschnitte `## Ausgangslage`, `## Meine Rolle`, `## Die Entscheidung`, `## Ergebnis` schreiben.
4. `featured: true` und `order` steuern die Startseite.

Die Detailseite und die Karte entstehen automatisch. Das Badge ist Pflicht: **verantwortet**, **KI-gestützt** oder **Nachbau**. Keine Karte ohne ehrliche Zuordnung.

### Fotografie

- Bilder in `public/img/gallery/<Kategorie>/` legen, WebP bevorzugt.
- `npm run gallery` erzeugt `src/data/gallery.json` mit Maßen und Alt-Texten.
- Kategorien und Reihenfolge stehen in `scripts/build-gallery.mjs`.
- Der Build ruft das Skript automatisch auf.
- **Fotoleiste auf der Startseite:** zeigt genau die Bilder aus `src/assets/fotoleiste/`, sortiert nach Dateiname (`01_Beschriftung_oben.jpg`, Regeln in `LIESMICH.md` im Ordner). Astro verkleinert sie beim Build auf WebP in 320/480/720 px. Verhalten (Buttons, Ziehen, Screenreader-Status): `src/scripts/photo-strip.ts`.
- Alle Bilder liegen in `public/img/` und werden mit der Seite von Cloudflare ausgeliefert, kein externer Bilddienst. `/img/*` wird ein Jahr gecacht (`public/_headers`): ein Bild **nie unter gleichem Namen ersetzen**, sondern neu benennen.
- Das Portrait (`src/assets/profil.jpg`) optimiert Astro beim Build zu WebP in drei Größen (`/_astro/…`).

### Logbuch

`npm run activity` liest die öffentlichen Repositories von `LegendeSamuel` und schreibt die letzten sechs nach `src/data/activity.json`. Der Build ruft das Skript auf; schlägt die API fehl, bleibt der letzte Stand.

### CV

`public/cv/Samuel-Seelig-Lebenslauf.pdf` ersetzen. Der Header-Button und alle CV-Links zeigen auf diese Datei.

## Design

- Farben, Abstände, Radien und Schatten nur über `design-system/tokens.css` (Quelle: `tokens.json`).
- Amber `#f2a007` ist der einzige Akzent. Keine zweite Signalfarbe.
- Schrift ist Lexend (SIL OFL 1.1), lokal aus `css/lexend-var.woff2`, eingebunden über `design-system/tokens.css`. Kein Typekit, keine Google Fonts.
- Zweite Stimme: System-Monospace für Labels, Metadaten und Logbuch, kein zusätzlicher Webfont.
- Texte auf Deutsch, Du-Form, ohne Emoji. Details im Abschnitt „Content fundamentals“ in `design-system/README.md`.

## Deployment (Cloudflare Workers)

```bash
npm run build
npx wrangler deploy
```

- `wrangler.jsonc` verweist auf `./dist`; ein Adapter ist für die statische Seite nicht nötig.
- `public/_redirects` leitet die alten `.html`-Adressen auf die neuen Pfade um.
- `public/_headers` setzt Security-Header und lange Cache-Zeiten für Bilder.
- Die CSP erlaubt derzeit `'unsafe-inline'` für die kleinen Inline-Skripte (Menü, Galerie). Bei Gelegenheit per Hash oder Nonce verschärfen.
- Live seit 04.12.2026 unter `seelig-designs.eu` (Custom Domains in `wrangler.jsonc`), Testadresse `seelig-designs.samuelseelig.workers.dev`.
- `src/worker.ts` leitet `www` auf die Hauptadresse um.
- Ein Push auf `main` baut und deployt automatisch (Cloudflare Workers Builds). Kein täglicher Neubau.

## Vor dem Launch

- [x] Cloudflare-Worker anlegen, Domain verbinden, Preview prüfen.
- [x] Rollen und KI-Anteil in den fünf Fallakten gegen die Realität prüfen.
- [x] Datenschutzerklärung mit dem tatsächlichen Host abgleichen.
- [ ] `public/cv` durch den finalen Lebenslauf ersetzen.
- [ ] Lighthouse auf Mobil prüfen (LCP, CLS, Kontrast).
- [ ] Optional: geschwärzte Screenshots der Artefakte statt der Textkarten.
- [ ] Optional: englische Fassung.

## Rechtliches

© Samuel Seelig. Alle Rechte vorbehalten. Das Repository ist öffentlich einsehbar, aber nicht frei lizenziert: Fotos, Videos, Logos, Texte, Design System und Code dürfen ohne Zustimmung nicht weiterverwendet werden. Details und Hinweise zu Bestandteilen Dritter (Lexend, HTML5 Boilerplate) in [`LICENSE.txt`](LICENSE.txt).

## Kontakt

- E-Mail: info@seelig-designs.eu
- GitHub: https://github.com/LegendeSamuel
- Instagram: https://www.instagram.com/samuel.seelig/
- Pexels: https://www.pexels.com/de-de/@samuel-seelig-5998373/
