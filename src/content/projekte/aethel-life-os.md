---
title: "Aethel Life OS: ein privates Produkt in der Testphase"
short: "Ein persönliches Produktivitäts- und Rollenspiel-System als Flutter-App – live auf Web, Cloud Run und Handy, aber noch nicht öffentlich."
role: "Produktdesign, Anforderungen, Performance-Tests, Release"
period: "Nov. – Dez. 2026"
year: 2026
metric: "9"
metricLabel: "Tage von der Idee bis v1.12"
badge: "ki"
status: "geschlossene Testphase"
stack:
  - Flutter
  - Firebase
  - Cloud Run
  - Vertex AI
  - Firestore
  - FCM
order: 4
featured: true
cover: "crystal"
cv:
  title: "Aethel Life OS"
  note: "privates Produkt, geschlossene Testphase"
  points:
    - "Flutter-App mit Firebase und Cloud Run; neun Tage von der Idee bis v1.12"
limit: "Privates Repo, kein öffentlicher Link. Der Code ist KI-gestützt entstanden; Produkt, Tests und Release liegen bei mir. Ich zeige die App gern im Gespräch."
---

## Ausgangslage

Ein persönliches Produktivitäts- und Gewohnheitssystem, das sich wie ein Rollenspiel anfühlt: Kristalle, Sterne, Gilden, ein Schwarzes Brett. Es sollte kein Demo bleiben, sondern ein Produkt, das auf dem Handy und im Web läuft. Die Daten sind persönlich, also privat.

## Meine Rolle

Ich habe das Produkt gestaltet und verantwortet: Anforderungen, Produktdesign, Performance-Tests und Release. Am Anfang standen ein UX-Audit und eine Recherche zur Motivation; daraus wurde ein Plan in fünf Wellen. Entscheidungen halte ich als datierte Architektur-Notizen fest. Der Code ist KI-gestützt entstanden; Produkt und Tests liegen bei mir.

## Die Entscheidung

Privat starten, nicht öffentlich. Kein App-Store-Release, kein öffentlicher Link, solange die Kernschleife nicht stabil ist. Die KI-Funktionen laufen über Cloud Run und Vertex AI in der EU, damit kein API-Schlüssel in der App steckt.

## Ergebnis

- v1.12.1 live auf Web, Cloud Run und Galaxy S24 Ultra, 26 Builds in 9 Tagen
- 127 HD-2D-Sprites, ein 6-Kristall-Hexagon mit 54 Sternen, Gilden und Push
- 102 von 102 Tests grün, ein Performance-Budget-Test verhindert Rückschritte
- Performance-Audit: Kompass 39× schneller, 165 Grafiken verlustfrei verkleinert
- Barrierefreiheit: WCAG-AA-Kontrast, große Touch-Ziele, Screenreader-Labels, weniger Animation auf Wunsch
