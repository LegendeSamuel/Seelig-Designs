# ACTIVE_STATE – Seelig-Designs

- **Last Updated:** 05.12.2026
- **Active Agent:** OpenCode
- **Current Goal:** Redesign ist live auf `seelig-designs.eu` (Cloudflare Workers). Pflege und kleine Verbesserungen.

## Stand
- `main` = Live-Stand; Push auf `main` baut und deployt automatisch (Workers Builds, ca. 75 s).
- Fünf Fallakten, Lab (inkl. `slopcheck`), Fotografie, Lichtpunkt, Fotoleiste (13 Bilder), Schrift Lexend lokal.
- Lebenslauf entsteht aus `src/data/cv.ts` + den `cv:`-Blöcken der Fallakten (`npm run cv` → `public/cv/Samuel-Seelig-Lebenslauf.pdf`); `/ueber/` importiert Kenntnisse, Sprachen und Engagement aus derselben Quelle.
- Neues Projekt aufnehmen: `docs/NEUES-PROJEKT.md`.

## Nächste Schritte
1. DKIM für IONOS-Mail in Cloudflare nachtragen (`s1-ionos._domainkey`, `s2-ionos._domainkey`, CNAME, ohne Proxy).
2. Aethel: Sprite-Zahl prüfen (127 laut ACTIVE_STATE, 125 laut Projektverlauf v1.11).
3. Optional: Lighthouse mobil; `hero.mp4` mit ffmpeg verkleinern (6 MB → ca. 1,5 MB), ggf. Clip als Banner auf Unterseiten.

## Fotoleiste
- Bilder in `src/assets/fotoleiste/` legen (Schema in `LIESMICH.md` dort), pushen, fertig.

## Dead Ends / Fallen
- Custom Domain scheitert, solange eigene A/AAAA/CNAME existieren (Code 100117).
- Kein Typekit/Sofia Pro, keine Kursive (Lexend hat keine).
- Bilder unter `/img/` nie unter gleichem Namen ersetzen (1 Jahr Cache).
- Vor Merge nach `main`: `git pull` und fremde Commits ansehen.
