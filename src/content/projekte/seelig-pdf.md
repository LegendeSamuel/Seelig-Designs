---
title: "Seelig PDF: 33 Werkzeuge, kein Upload"
short: "Eine PDF-Suite, die komplett lokal arbeitet – im Browser und als Desktop-App."
role: "Produkt, Anforderungen, Tests, Release"
period: "2026"
year: 2026
metric: "33"
metricLabel: "Werkzeuge, 0 Uploads"
badge: "ki"
status: "live · Open Source"
stack:
  - JavaScript
  - pdf.js
  - Tauri v2 (Rust)
  - Vitest
  - Playwright
  - GitHub Actions
order: 3
featured: true
cover: "pdf"
cv:
  title: "Seelig PDF: 33 Werkzeuge, kein Upload"
  note: "öffentlich, pdf.seelig-designs.eu"
  points:
    - "33 lokale Werkzeuge ohne Upload; Produkt, Anforderungen, Tests und Release"
limit: "Der Code ist KI-gestützt entstanden. Meine Arbeit waren Anforderungen, Prüfung, Tests und das Release. Die macOS-Version ist noch nicht signiert."
link: "https://pdf.seelig-designs.eu"
linkLabel: "pdf.seelig-designs.eu"
---

## Ausgangslage

Bestehende PDF-Werkzeuge laden Dateien auf einen Server oder verlangen ein Abo. Für sensible Dokumente ist beides schwer zu erklären. Ich wollte eine Alternative, die ohne Konto, Upload oder Tracking funktioniert.

## Meine Rolle

Ich habe das Produkt verantwortet: Anforderungen, Testpläne, Prüfung und Release. Der Code ist KI-gestützt entstanden; ich habe nicht programmiert. Jede Änderung habe ich gegen die Anforderungen geprüft, die Werkzeuge getestet und die Releases begleitet. Mehrere Agenten haben mitgearbeitet, gesteuert über die Kommandozentrale. Die Linux- und macOS-Version kam als Pull Request von Copilot.

## Die Entscheidung

Kein Server, keine Telemetrie, keine Hintergrund-Updates. Der Preis dafür ist langsameres Wachstum. Der Gewinn ist ein Produkt, dessen Versprechen man nachprüfen kann: Der Quellcode ist [öffentlich auf GitHub](https://github.com/LegendeSamuel/Seelig-PDF).

## Ergebnis

- 33 PDF-Werkzeuge und ein Reader mit Tabs, Suche und Split-View
- Browser und Desktop für Windows, Linux und macOS
- 5 Releases in 10 Tagen, jedes mit Prüfsummen für alle drei Systeme
- AES-256-Verschlüsselung; unter Windows Ed25519-signierte Updates
- Sicherheit geprüft mit statischer Analyse, Trusted Types und Red-Team-Tests im Browser
- Keine Datei verlässt das Gerät
