---
title: "Memory, Brain, Zentrale: ein Zustand für alles"
short: "Vier Agenten, mehrere Geräte, ein gemeinsames Gedächtnis - damit kein Projektstand mehr verloren geht."
role: "Konzept, Architektur, Einrichtung, Betrieb"
period: "2026"
year: 2026
metric: "4"
metricLabel: "Agenten, ein Gedächtnis"
badge: "verantwortet"
status: "live · privat"
stack:
  - agentmemory
  - MCP
  - Docker
  - Caddy
  - WireGuard
  - Python
order: 1
featured: true
cover: "console"
cv:
  title: "Agent-Hub: vier Agenten, ein Gedächtnis"
  note: "privat"
  points:
    - "Vier Agenten, mehrere Geräte, ein Gedächtnis; Konzept, Architektur und Betrieb"
limit: "Kein öffentliches Produkt: Zentrale und Gedächtnis laufen nur im Heimnetz und über WireGuard. agentmemory ist ein Open-Source-Werkzeug, das ich eingerichtet habe und betreibe. Der eigene Code ist mit KI-Unterstützung entstanden; Architektur, Einrichtung und Betrieb sind meine Arbeit."
---

## Ausgangslage

18 Projekte, mehrere Geräte, vier Agenten. Jede Sitzung begann mit derselben Frage: Was war der Stand? Jedes Werkzeug hatte sein eigenes Gedächtnis, jede Übergabe kostete Kontext. Einige Projekte wurden begonnen und dann vergessen, weil der Stand nirgends verlässlich lag.

## Meine Rolle

Ich habe das Agent-Hub konzipiert und eingerichtet. Es arbeitet auf vier Ebenen: ein kurzes Whiteboard je Projekt (`ACTIVE_STATE.md`), das gemeinsame Gedächtnis **agentmemory** (das „Brain“), die geteilte Bibliothek **agent-kit** für Regeln, Skills und Dokumentation und die Doku im jeweiligen Projekt. Die **Kommandozentrale** zeigt alles in einem Dashboard: Projektstand, Chats, Kontingente und die Doku aller Repos.

Dazu Caddy für TLS, WireGuard für den Zugriff, Docker für die Dienste, ein gemeinsamer Login für beide Oberflächen und eine GitHub App für den Repository-Zugriff, ohne dass auf dem Agent-PC ein Token liegt.

## Die Entscheidung

Ein Zustand statt vieler, und Agenten nur mit Freigabe. Die Agenten laufen auf einem eigenen PC unter einem Konto ohne Admin-Rechte und dürfen nicht selbst pushen. Eine Sitzung endet als Pull Request, den ich freigebe. Gespeichert wird im Heimnetz, nicht bei einem Cloud-Memory-Dienst. Dokumentation ist ein Produkt, kein Nebenprodukt.

## Ergebnis

- 18 Projekte in einem gemeinsamen Stand
- 4 Agenten (Claude, OpenCode, Copilot, Antigravity) greifen auf dasselbe Gedächtnis zu
- Umzug auf den Heimserver ohne Verlust: 353 Erinnerungen, 221 Sitzungen, über 43.000 Beobachtungen
- Ablauf von Chat über Pull Request bis Merge Ende-zu-Ende geprüft
- Agenten setzen dort an, wo die letzte Sitzung aufgehört hat
