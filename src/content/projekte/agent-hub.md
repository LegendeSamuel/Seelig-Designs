---
title: "Memory, Brain, Zentrale: ein Zustand für alles"
short: "Vier Agenten, mehrere Geräte, ein gemeinsames Gedächtnis - damit kein Projektstand mehr verloren geht."
role: "Konzept, Architektur, Einrichtung, Betrieb"
period: "2026"
year: 2026
metric: "3"
metricLabel: "Schichten, ein Gedächtnis"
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
limit: "Kein öffentliches Produkt: Die Zentrale und das Gedächtnis laufen nur im Heimnetz und über WireGuard. Der Code ist mit KI-Unterstützung entstanden; Architektur, Einrichtung und Betrieb sind meine Arbeit."
---

## Ausgangslage

18 Projekte, mehrere Geräte, vier Agenten. Jede Sitzung begann mit derselben Frage: Was war der Stand? Jedes Werkzeug hatte sein eigenes Gedächtnis, jede Übergabe kostete Kontext. Einige Projekte wurden begonnen und dann vergessen, weil der Stand nirgends verlässlich lag.

## Meine Rolle

Ich habe das Agent-Hub konzipiert und eingerichtet: **agentmemory** als gemeinsames Gedächtnis mit vier Ebenen (working, episodic, semantic, procedural), **agent-kit** als geteilte Bibliothek für Regeln, Skills und Dokumentation, die **Kommandozentrale** als Dashboard für Projektstand, Chats, Kontingente und Bibliothek. Dazu Caddy für TLS, WireGuard für den Zugriff, Docker für die Dienste und eine GitHub App für Repository-Zugriff, ohne dass auf dem Agent-PC ein Token liegt.

## Die Entscheidung

Ein Zustand statt vieler. Nicht jede App bekommt ihr eigenes Gedächtnis, sondern es gibt ein gemeinsames. Zugriff nur im Heimnetz und über WireGuard; keine Cloud-Memory. Dokumentation ist ein Produkt, kein Nebenprodukt.

## Ergebnis

- 18 Projekte in einem gemeinsamen Stand
- 4 Agenten (Claude, OpenCode, Copilot, Antigravity) greifen auf dasselbe Gedächtnis zu
- 4 Gedächtnis-Ebenen: working, episodic, semantic, procedural
- Ein Dashboard für Projektstand, Chats, Kontingente und Bibliothek
- Agenten setzen dort an, wo die letzte Sitzung aufgehört hat
