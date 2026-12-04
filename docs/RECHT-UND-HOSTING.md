# Recht, Datenschutz & Hosting – To-do-Liste für den Launch

> **Wichtiger Hinweis:** Das hier ist eine strukturierte Arbeitsliste, **keine
> Rechtsberatung**. Rechtstexte solltest du mit einem geprüften Generator
> (z. B. eRecht24, Dr. Schwenke, IT-Recht Kanzlei) erstellen und im Zweifel
> anwaltlich prüfen lassen. Ich erfinde bewusst keine verbindlichen
> Rechtstexte für dich.

---

## 1. Konkrete Findings aus deinem aktuellen Code (Priorität!)

Diese drei Punkte sind echte DSGVO-Themen, die aus dem bestehenden Code
kommen – bitte zuerst ansehen:

### ✅ YouTube-Showreel – ERLEDIGT (Click-to-load eingebaut)
Früher lud das eingebettete YouTube-Video **beim Seitenaufruf** und verband
sich mit Google/DoubleClick, bevor der Besucher zugestimmt hatte.
**Jetzt gelöst:** Es wird zunächst nur ein lokales Standbild mit Play-Button
und Hinweistext gezeigt; das echte iframe (über `youtube-nocookie.com`) lädt
**erst nach Klick**. Damit werden vor der aktiven Einwilligung keine Daten an
Google übertragen – gut für Datenschutz *und* Ladezeit.

### ✅ Schriften – Lexend, lokal ausgeliefert (seit 04.12.2026)
Bis November 2026 kam Sofia Pro über das Adobe-Fonts-Kit `ycu3fcu`
(`use.typekit.net`). Die Lizenz deckte nur diese Einbindung ab, **nicht** das
Selbst-Hosten der WOFF2-Dateien; die wurden deshalb im November 2026 entfernt
(Anlass: Anfrage von Font Radar im Auftrag von Mostardesign).

Seit **04.12.2026** nutzt die Website **Lexend** unter der **SIL Open Font
License 1.1** (Lizenztext: `css/OFL-Lexend.txt`). Die Schrift
(`css/lexend-var.woff2`, variabel 100–900) wird **lokal von derselben Domain**
ausgeliefert (`css/lexend.css`); es gibt keine Verbindung zu Adobe Fonts,
Typekit oder anderen Schrift-CDNs und damit keine IP-Übertragung an Adobe
bzw. in die USA. Die OFL erlaubt das Selbsthosten ausdrücklich.
- Folge: Die Datenschutzerklärung ist anzupassen – der Abschnitt
  „Schriftarten“ nannte bisher Adobe Fonts (in `privacy-policy.html` bereits
  auf lokal ausgelieferte Schrift umgestellt, juristisch noch zu prüfen).
- Keine Sofia-Pro-/Typekit-Dateien wieder ins Repository legen.

### 🟠 Kontaktformular über Formspree (USA)
`contact.html` schickt das Formular an `formspree.io` – ein US-Dienst, der die
Daten deiner Interessenten verarbeitet.
- In der Datenschutzerklärung **nennen** (Formspree als Auftragsverarbeiter).
- **AVV/DPA** mit Formspree abschließen (bieten sie an).
- Alternativ ein EU-Formular-Backend erwägen.

---

## 2. Impressum (§ 5 DDG)

Die Seite `imprint.html` existiert; die Rechtsgrundlage wurde bereits von
§ 5 TMG auf **§ 5 DDG** aktualisiert. Noch zu tun:
- [ ] Inhalt auf **Deutsch** bereitstellen (aktuell Englisch). Für ein
      DACH-Angebot sollte das Impressum deutsch sein.
- [ ] Vollständigkeit prüfen: Name, Anschrift, E-Mail **und Telefon**,
      USt-IdNr. (vorhanden). Bei erlaubnispflichtigen Tätigkeiten ggf. weitere
      Angaben – bei reiner Fotografie i. d. R. nicht nötig.
- [ ] Angaben aktuell halten (Adresse/USt-IdNr.).

## 3. Datenschutzerklärung (DSGVO)

`privacy-policy.html` ist vorhanden, aber auf Englisch und muss zu deinem
tatsächlichen Setup passen. Sie muss **alle** eingesetzten Dienste abdecken:
- [ ] Auf **Deutsch** erstellen (Generator nutzen).
- [ ] Hosting: **GitHub Pages** (GitHub = US-Anbieter, Server-Logs/IP) nennen.
- [ ] **Formspree** (Kontaktformular) nennen.
- [ ] **YouTube** (Showreel) nennen – ist bereits enthalten, an die gewählte
      Lösung aus Punkt 1 anpassen.
- [ ] **Schriften**: Lexend (SIL OFL 1.1), lokal ausgeliefert – Abschnitt in der Datenschutzerklärung anpassen (bisher Adobe Fonts).
- [ ] **WhatsApp**-Link (Klick führt zu Meta/WhatsApp) nennen.
- [ ] Betroffenenrechte, Rechtsgrundlagen (Art. 6 DSGVO), Kontakt der
      verantwortlichen Stelle.

## 4. Cookie-Consent / TDDDG (§ 25)

- Aktuell speichert die Seite nur einen **technisch notwendigen** Wert im
  localStorage (`cookiesAccepted`) – dafür ist **keine Einwilligung** nötig,
  der Banner ist nur ein Hinweis.
- **YouTube ist entschärft** (Click-to-load) **und die Schriften sind selbst
  gehostet** – es lädt also **nichts** mehr ohne Zustimmung von externen
  Servern. Damit kommst du realistisch **ganz ohne Consent-Banner** aus; der
  vorhandene Hinweis ist rein informativ und könnte sogar entfallen.
- Kein Analytics ausgewählt → keine zusätzliche Consent-Pflicht dadurch. 👍

## 5. Auftragsverarbeitung (AVV / DPA)

Verträge zur Auftragsverarbeitung mit allen Dienstleistern, die
personenbezogene Daten verarbeiten:
- [ ] GitHub (Hosting)
- [ ] Formspree (Formular)
- [ ] Google (YouTube) – Adobe Fonts entfällt seit 04.12.2026 (Lexend lokal)

## 6. AGB & Widerruf

- Nur nötig, wenn du **online kostenpflichtige Leistungen/Buchungen** direkt
  über die Seite verkaufst. Aktuell ist die Seite ein Portfolio mit
  Kontaktaufnahme → **vorerst nicht erforderlich**. Sobald du z. B. Pakete
  online buchbar machst: AGB + Widerrufsbelehrung ergänzen.

## 7. Barrierefreiheit (BFSG, seit 28.06.2025)

- Das BFSG betrifft u. a. „Dienstleistungen im elektronischen
  Geschäftsverkehr" für Verbraucher.
- **Kleinunternehmer-Ausnahme:** Für *Dienstleistungen* sind Anbieter mit
  < 10 Beschäftigten **und** ≤ 2 Mio. € Jahresumsatz i. d. R. **ausgenommen**.
  Als Einzel-/Kleinunternehmer fällst du damit wahrscheinlich nicht unter die
  Pflicht – **das solltest du aber für deinen Fall verbindlich klären**.
- Unabhängig davon: **WCAG 2.1 AA als Best Practice** umsetzen (gute
  Grundlagen sind bereits drin: semantisches HTML, Alt-Texte, Tastatur-Lightbox,
  aria-Attribute). Noch prüfen: Farbkontraste (das helle Grau auf Dunkel und
  das Amber auf Dunkel mit einem Kontrast-Checker gegen 4.5:1 testen).

---

## 8. Hosting & Domain (Stand: 04.12.2026)

Die Seite läuft seit 04.12.2026 auf **Cloudflare Workers mit Static Assets**
(Worker `seelig-designs`) unter **`https://seelig-designs.eu/`**. Vorher
GitHub Pages; Pages ist abgeschaltet. Domain und Postfach liegen bei **IONOS**
(Paket „Mail Basic 1“). Die **DNS-Zone liegt seit 25.11.2026 bei Cloudflare**
(Nameserver `etienne`/`liv.ns.cloudflare.com`); DNS-Änderungen also im
Cloudflare-Dashboard, nicht bei IONOS. Verlauf und Begründungen:
[PROJEKTVERLAUF.md](PROJEKTVERLAUF.md).

**Aufbau**
- `seelig-designs.eu` und `www.seelig-designs.eu` sind **Custom Domains** des
  Workers (in `wrangler.jsonc` unter `routes`). Cloudflare verwaltet die
  DNS-Einträge dafür selbst; keine eigenen A/AAAA/CNAME-Einträge für diese
  Namen anlegen, sonst schlägt das Deployment fehl.
- `src/worker.ts` leitet `www` per 301 auf die Adresse ohne `www`; alles
  andere kommt aus `dist/` (inklusive `_headers`, `_redirects`, 404-Seite).
- Testadresse: `seelig-designs.samuelseelig.workers.dev`.
- Deployment: `npm run build` und `npx wrangler deploy`, oder automatisch bei
  jedem Push auf `main` über Cloudflare Workers Builds (Worker mit dem Repo
  verbunden). Kein zeitgesteuerter Neubau.
- Die alte `CNAME`-Datei liegt nur noch als Archiv in `legacy/CNAME`.
- Mail: MX (`mx00`/`mx01.ionos.de`), SPF (`include:_spf-eu.ionos.com`) und
  DMARC (`CNAME` auf `dmarc.ionos.de`) sind in der Cloudflare-Zone vorhanden.
  **DKIM (`s1-ionos`/`s2-ionos._domainkey`) fehlt seit dem Umzug** (geprüft
  04.12.2026) und muss in Cloudflare nachgetragen werden.
- Weitere Subdomains derselben Zone (`pdf.`, `*.home.`) gehören zu anderen
  Projekten, siehe `agent-kit/docs/infrastruktur/DOMAIN_SEELIG_DESIGNS_EU.md`.

**Sicherheit**
- 2FA am IONOS-Konto und im Webmail; die Reset-Mail des Kontos ist eine
  Adresse außerhalb dieser Domain.
- Domain Guard bei IONOS aktiv.
- Externe Mailprogramme nutzen ein App-Passwort pro Gerät.

**Bei Änderungen am Code beachten**
- `canonical`, `og:url`, `og:image`, JSON-LD, `sitemap.xml` und `robots.txt`
  verwenden ausschließlich `https://seelig-designs.eu/…`.
- Beim Wechsel des Hosts Datenschutzerklärung (Abschnitt „Hosting“),
  `public/_headers` und diesen Abschnitt gemeinsam anpassen.

---

## 9. Noch offen aus dem 12-Punkte-Plan (Business/Inhalt – von dir)

- **Punkt 1:** messbare KPIs, Zielgruppe, Wettbewerbsanalyse festlegen.
- **Punkt 6:** Keyword-Recherche; **Google Search Console** einrichten
  (Domain verifizieren, `sitemap.xml` einreichen) – sobald die finale Domain
  steht.
- **Punkt 12:** Wartung/Backups (GitHub ist versioniert), Content-Pflege,
  regelmäßige Reviews.
