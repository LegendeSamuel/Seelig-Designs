# Neues Projekt auf die Website bringen

Anleitung für jeden Agenten (Claude Code, OpenCode, Copilot, Antigravity) und für Samuel selbst. Sie ist so geschrieben, dass sie ohne weiteren Kontext funktioniert.

**Auftrag an einen Agenten, kurz:**
> „Lies `docs/NEUES-PROJEKT.md` und nimm Projekt X auf die Website. Infos: …“

---

## 1. Erst klären, dann schreiben

Vor jeder Datei diese vier Fragen beantworten. Fehlt eine Antwort, **nachfragen statt erfinden**.

| Frage | Wofür |
|---|---|
| Was ist das Projekt in einem Satz? | `short` |
| Was war Samuels Anteil, was nicht? | `role`, `badge`, `limit` |
| Welche Zahl stimmt nachweislich? | `metric` |
| Öffentlich, privat oder Testphase? | `status`, `link` |

Zahlen nur, wenn sie belegt sind (Repo, Release, Dashboard). Lieber keine Zahl als eine geschätzte.

## 2. Fallakte oder Lab?

- **Fallakte** (`/arbeiten/`): ein Hauptprojekt mit Ausgangslage, Entscheidung und Ergebnis. Derzeit fünf: Agent-Hub, Heimserver/Minecraft, Seelig PDF, Aethel Life OS, WetterWallpaper.
- **Lab** (`/lab/`): Werkzeuge, private Helfer, Lernstudien, Pausiertes. Eine Karte, kein eigener Text.
- **Nachbau / Fork**: immer Lab mit `visibility: "study"` und Badge `nachbau`, nie Fallakte.

Bewusst **nicht** auf der Seite: das Prüfwerkzeug (550.000 Wörter), Wiesbaden.chat / Bürgeranfragen, Vergabe- und Ausschreibungsfälle. Nicht wieder aufnehmen, ohne Samuel zu fragen.

## 3a. Fallakte anlegen

Datei `src/content/projekte/<slug>.md`. Der Slug wird die URL (`/arbeiten/<slug>/`), also kurz, klein, mit Bindestrichen. Vorlage: `heimserver-minecraft.md`.

```yaml
---
title: "Name: was es kann"            # Form „Name: Kernaussage“
short: "Ein Satz für Karte und Kopf."
role: "Anforderungen, Tests, Release" # Samuels Anteil, kommagetrennt
period: "2026"                        # oder "2025–2026"
year: 2026
metric: "33"                          # eine belegte Zahl, groß auf dem Cover
metricLabel: "Werkzeuge, 0 Uploads"   # kurz, passt in eine Zeile
badge: "ki"                           # verantwortet | ki | nachbau
status: "live"                        # live · privat | geschlossene Testphase | öffentlich …
stack:
  - Flutter
  - Firebase
order: 6                              # Reihenfolge auf Start- und Arbeiten-Seite
featured: true                        # true = erscheint auf der Startseite
cover: "crystal"                      # siehe Tabelle unten
limit: "Was nicht behauptet wird."
link: "https://…"                     # optional, nur bei öffentlichen Projekten
linkLabel: "Live ansehen"             # optional
---

## Ausgangslage
## Meine Rolle
## Die Entscheidung
## Ergebnis
```

Unter `## Ergebnis` eine Liste mit 3–5 Punkten. Die Detailseite, die Karte, die Sitemap und der Lichtpunkt-Effekt entstehen automatisch.

**Badges, ehrlich vergeben:**

| Badge | Wann |
|---|---|
| `verantwortet` | Samuel hat konzipiert, eingerichtet und betreibt es (z. B. Server, Agent-Hub). |
| `ki` | Der Code ist KI-gestützt entstanden; Samuels Teil sind Anforderungen, Prüfung, Tests, Release. |
| `nachbau` | Fork oder Nachbau zum Lernen. Gehört ins Lab. |

`limit` sagt immer, was nicht behauptet wird (z. B. „Der Code ist KI-gestützt entstanden …“).

**Cover-Varianten** (`src/components/CaseCover.astro`):

| `cover` | Motiv | passt zu |
|---|---|---|
| `console` | Punktraster | Agenten, Dashboards |
| `server` | Rack-Balken | Infrastruktur, Betrieb |
| `pdf` | gestapelte Seiten | Dokumente, Werkzeuge |
| `crystal` | Hexagone | Apps, Spiele |
| `weather` | Sonne, Horizont | Foto, Bild, Natur |
| `workflow`, `chart` | Ablauf, Diagramm | Prozesse, Daten |

Neue Variante nötig? An drei Stellen ergänzen: Enum in `src/content.config.ts`, Markup in `CaseCover.astro`, CSS `.cover--<name>` in `src/styles/global.css` (Abschnitt „Variante …“). Nur Tokens und Amber, keine neue Farbe.

## 3b. Lab-Karte anlegen

Eintrag in `src/data/lab.ts`:

```ts
{
  id: "share-collector",
  title: "Share-Collector",
  short: "Ein bis zwei Sätze.",
  role: "Workflow-Idee, Spezifikation, Betrieb",
  badge: "ki",
  facts: ["Python + SQLite", "Nur im Heimnetz"],   // 2–3 kurze Chips
  visibility: "local",          // public | private | local | study
  visibilityNote: "Läuft ausschließlich im eigenen VPN",
  href: "https://…",            // nur bei public
  hrefLabel: "GitHub-Repo ansehen",
  order: 7,
},
```

Bei `private`/`local` sagt `visibilityNote`, **warum** es privat bleibt.

## 4. Zahlen und Aufzählungen mitziehen

Die Anzahl der Fallakten steht an festen Stellen im Text. Kommt eine sechste Fallakte dazu (oder fällt eine weg), alle anpassen:

- `src/pages/index.astro`: `slice(0, 5)`, Überschrift „Fünf Projekte.“, Aufzählung in der Karte „Alle Projekte ansehen“, Lab-Lead „Die fünf Hauptprojekte …“
- `src/pages/arbeiten/index.astro`: Lead „Fünf Projekte …“
- `src/pages/lab.astro`: `description`, Lead mit der Aufzählung, Fußzeile „Die fünf Hauptprojekte …“

Suchen mit: `Select-String -Path src\**\*.astro -Pattern "[Ff]ünf"`.

Optional: Station in `src/pages/ueber.astro` (Werdegang) und Logbuch-Eintrag in `src/pages/lab.astro` (`log`).

## 5. Schreibregeln

- Deutsch, Ich-Form in Fallakten, kein Emoji.
- Keine Geviertstriche (—). Gedankenstrich als ` – ` oder ` - `, in Labels `·`.
- Keine Dreier-Rhythmen („ohne X, ohne Y und ohne Z“), keine Floskeln („nahtlos“, „Hype“, „innovativ“).
- Nichts erfinden: keine Kundenzahlen, keine Nutzerzahlen, keine Code-Autorenschaft.
- Private Details (IPs, Hostnamen, Zugangswege) nicht auf die Seite.

## 6. Prüfen

```powershell
npm run build
# Slopcheck über alle Seiten, Ziel 5/5
$env:PYTHONIOENCODING="utf-8"
Get-ChildItem dist -Recurse -Filter index.html | ForEach-Object {
  python "$HOME\.config\opencode\skills\slopcheck\scripts\deslop.py" $_.FullName --lang de
}
npm run preview   # http://localhost:4321 ansehen, Desktop und Handy-Breite
```

Bekannte Fehlalarme des Slopchecks: belegte Zahlen wie „18 Projekte“ und die Bindestriche in `seelig-designs.eu`. Alles andere beheben.

Sichtprüfung: Karte auf `/` und `/arbeiten/`, Detailseite, Cover-Motiv sichtbar, Label nicht abgeschnitten, kein horizontales Scrollen bei 390 px.

## 7. Abschließen

- Nur die eigenen Dateien stagen (`git status` prüfen, kein blindes `git add -A`, falls ein anderer Agent parallel arbeitet).
- Commit-Nachricht auf Deutsch, z. B. `inhalt: Fallakte <Name> ergänzt`.
- Pushen und Deployen nur nach Rückfrage bei Samuel.
- Bei einer neuen Fallakte einen Satz in `docs/PROJEKTVERLAUF.md` ergänzen.
