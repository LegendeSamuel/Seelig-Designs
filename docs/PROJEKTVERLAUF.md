# Projektverlauf und Entscheidungen

Stand: 04.12.2026 · Was an der Website gemacht wurde, warum und wofür wir uns entschieden haben, von Anfang bis heute.

Aktueller Aufbau von Hosting und Domain: [RECHT-UND-HOSTING.md](RECHT-UND-HOSTING.md), Abschnitt 8. Die Domain wird auch von anderen Diensten genutzt; die Übersicht über die ganze Zone steht in `agent-kit/docs/infrastruktur/DOMAIN_SEELIG_DESIGNS_EU.md`.

## Zeitleiste

| Datum | Was | Quelle |
|---|---|---|
| 06.02.2025 | Repository angelegt, statische Seite auf GitHub Pages unter `legendesamuel.github.io/Seelig-Designs/` | Git-Historie |
| 20.07.2026 | Launch-Checkliste: Galerie aus Ordnern (`npm run gallery`), Hero-Video auf Unterseiten, Impressum/Datenschutz überarbeitet, Sofia Pro selbst gehostet (später zurückgenommen) | PR #2, #3 |
| 08.11.2026 | Design System für Coding-Agents exportiert, README, Aufräumen (Webpack-Build und Altcode entfernt, Lizenz neu), Instagram auf `@samuel.seelig` | PR #4, #5 |
| 14.11.2026 | Domain `seelig-designs.eu` mit IONOS „Mail Basic 1“ gemietet, DNS auf GitHub Pages umgestellt, HTTPS aktiviert | Chat „Domain bei IONOS“ |
| 15.11.2026 | Code auf die neue Domain umgestellt (canonical, OG, JSON-LD, Sitemap), neue Mailadresse `info@seelig-designs.eu`, Datenschutz ergänzt | Commits `841334e`, `918e6a0` |
| 17.11.2026 | Sofia Pro über Adobe Fonts (Kit `ycu3fcu`) statt selbst gehosteter WOFF2 | Commit `c0d6455`, Chat „Sophia Pro font licensing“ |
| 25.11.2026 | Nameserver der Domain von IONOS zu Cloudflare umgezogen, Zone gehärtet, `pdf.seelig-designs.eu` für Seelig PDF (Cloudflare Pages) | Antigravity-Sitzung, Gedächtnis |
| 03.12.2026 | `*.home.seelig-designs.eu` für das Home-Agent-Hub (Caddy, Wildcard-TLS per Cloudflare DNS-01) | `agent-kit/docs` |
| 04.12.2026 | Schrift auf Lexend umgestellt (lokal, SIL OFL 1.1); Adobe-Fonts-Kit `ycu3fcu` entfällt, Datenschutz entsprechend angepasst | Commits `061950f`, `b771d87` |

## Entscheidungen

### Hosting auf GitHub Pages statt IONOS-Webspace (14.11.2026)
- **Kontext:** Das IONOS-Paket „Mail Basic 1“ enthält Domain und Postfach, aber keinen Webspace. Ziel war, nichts dazuzukaufen.
- **Entscheidung:** Die Seite bleibt auf GitHub Pages (kostenlos, die Seite war schon dort). Die Domain zeigt per DNS dorthin.
- **Folgen:** Keine Hosting-Kosten. HTTPS-Zertifikat kommt kostenlos von GitHub (Let's Encrypt) und verlängert sich selbst; das kostenpflichtige SSL-Zertifikat von IONOS ist nicht nötig. Weil die Seite statisch ist, geht kein PHP, keine Datenbank, kein WordPress. Formulare laufen deshalb über Formspree.

### Domain ohne `www` als Hauptadresse (14.11.2026)
- **Entscheidung:** `seelig-designs.eu` ist die Hauptadresse, `www` zeigt per CNAME auf `legendesamuel.github.io`. GitHub leitet `www` und die alte `github.io`-Adresse per 301 auf die Hauptadresse um.
- **Folgen:** Die Datei `CNAME` im Repo (Inhalt `seelig-designs.eu`) darf nicht gelöscht werden.

### E-Mail bleibt bei IONOS (14.11.2026, gilt weiter)
- **Entscheidung:** Nur die Einträge für die Website ändern, MX/SPF/DKIM/DMARC von IONOS nicht anfassen.
- **Folgen:** Beim Umzug der Nameserver zu Cloudflare (25.11.) mussten diese Einträge in die neue Zone übernommen werden. MX, SPF, DMARC und autodiscover sind da, **die DKIM-Einträge fehlen** (siehe „Offen“).

### Schrift Sofia Pro nur über Adobe Fonts (17.11.2026)
- **Kontext:** Anfrage von Font Radar im Auftrag von Mostardesign; die Lizenz deckt das Selbst-Hosten nicht ab.
- **Entscheidung:** WOFF2-Dateien entfernt, Einbindung über `https://use.typekit.net/ycu3fcu.css`. Keine Schriftdateien mehr ins Repo.
- **Folgen:** IP-Übertragung an Adobe, in der Datenschutzerklärung genannt.
- **Abgelöst am 04.12.2026** durch lokal ausgeliefertes Lexend, siehe unten.

### Schrift Lexend statt Sofia Pro (04.12.2026)
- **Kontext:** Sofia Pro ist eine kommerzielle Lizenzschrift (Adobe Fonts) und war ohnehin nur als Übergangslösung eingebunden. Die Marke Seelig Designs stellt seither auf Lexend um – einheitlich in Zentrale, AgentMemory-Theme, Finanz-Dashboard, Seelig-TV-OS und Seelig-PDF.
- **Entscheidung:** `css/lexend.css` bindet die variable Lexend (100–900) lokal aus `css/lexend-var.woff2` ein, Lizenz `css/OFL-Lexend.txt`. Kein Typekit, keine Google Fonts, keine externen Schrift-Requests mehr.
- **Folgen:** Die Einbindung über `use.typekit.net/ycu3fcu.css` (17.11.) ist damit ersetzt und darf nicht zurückkommen. Lexend hat keinen kursiven Schnitt; Kursivschrift wird synthetisch erzeugt und ist zu vermeiden. Datenschutzerklärung und `docs/RECHT-UND-HOSTING.md` sind angepasst.

### Nameserver bei Cloudflare (25.11.2026)
- **Kontext:** Am 14.11. galt noch „Nameserver bei IONOS lassen“, damit die Mail sicher weiterläuft. Später kamen Dienste dazu, die Cloudflare brauchen (Seelig PDF auf Cloudflare Pages, Wildcard-Zertifikate per DNS-01 für das Home-Agent-Hub).
- **Entscheidung:** Zone `seelig-designs.eu` liegt bei Cloudflare (`etienne.ns.cloudflare.com`, `liv.ns.cloudflare.com`). Die Domain selbst bleibt bei IONOS registriert.
- **Folgen:** DNS-Änderungen an der Website jetzt im Cloudflare-Dashboard, nicht mehr bei IONOS. Die Website-Einträge zeigen weiter direkt auf GitHub Pages (Antwort-Header `Server: GitHub.com`).

## Stolpersteine, die schon einmal passiert sind
- **Tippfehler in der Custom Domain (14.11.2026):** In GitHub stand `seelig-design.eu` (ohne s). Folge: „DNS check unsuccessful“ und kein HTTPS. Immer die Domain exakt prüfen.
- **Nicht wiederholt Remove/Save klicken:** Jedes Neu-Speichern der Custom Domain startet die Zertifikatsausstellung neu.
- **IONOS löschte A/AAAA als Gruppe:** Beim Entfernen des ersten Parkseiten-Eintrags waren alle vier weg.

## Offen
- **DKIM fehlt seit dem Cloudflare-Umzug:** `s1-ionos._domainkey` und `s2-ionos._domainkey` lösen öffentlich nicht auf (geprüft 04.12.2026). In Cloudflare als CNAME auf `s1.dkim.ionos.com` bzw. `s2.dkim.ionos.com` anlegen, **ohne Proxy** (graue Wolke). Ohne DKIM können Mails von `info@seelig-designs.eu` im Spam landen.
- Restliche Punkte aus [RECHT-UND-HOSTING.md](RECHT-UND-HOSTING.md) (Impressum/Datenschutz auf Deutsch, AVV mit GitHub/Formspree, Search Console).
