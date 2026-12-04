---
title: "Heimserver und Minecraft auf Abruf"
short: "Ein Laptop als 24/7-Server: Dokumente, Agent-Hub und ein Minecraft-Server, der schläft, wenn niemand spielt."
role: "Einrichtung und Betrieb"
period: "2026"
year: 2026
metric: "1"
metricLabel: "offener Port nach außen"
badge: "verantwortet"
status: "live · privat"
stack:
  - Ubuntu Server
  - LUKS
  - WireGuard
  - Caddy
  - Docker
  - Paperless
order: 2
featured: true
cover: "server"
limit: "Ein Laptop, ein Standort, kein Rechenzentrum. Kein Hochverfügbarkeits-Setup; die offenen Betriebspunkte stehen im Runbook."
---

## Ausgangslage

Dokumente, der Agent-Hub und ein Minecraft-Server sollten 24/7 laufen, ohne Cloud-Kosten. Persönliche Dokumente dürfen das Haus nicht verlassen. Gleichzeitig sollte der Server nicht wie ein offenes Scheunentor im Internet stehen.

## Meine Rolle

Ich habe den Heimserver auf einem Samsung Galaxy Book 2 aufgesetzt: Ubuntu Server 26.04 LTS, vollverschlüsselte SSD (LUKS), feste IP, WireGuard, Caddy mit Wildcard-TLS über Cloudflare DNS-01, Docker-Dienste für Paperless, agentmemory, Kommandozentrale und Share-Collector. Minecraft läuft auf dem separaten Agent-PC, mit Whitelist, DynDNS und Wake-on-LAN.

## Die Entscheidung

Nur ein Port nach außen: WireGuard auf UDP 51820. Alles andere ist zu. Minecraft bleibt auf dem PC, nicht auf dem Dokumentenserver. Docker nur mit sudo. Für Paperless läuft die KI lokal; persönliche Dokumente gehen nicht an einen Cloud-Anbieter.

## Ergebnis

- 1 offener Port nach außen (WireGuard)
- 24/7 Agent-Hub auf einem Laptop mit 8 GB RAM
- Dokumente bleiben im Haus (Paperless, LUKS)
- Minecraft auf Abruf: Whitelist, 30 Minuten Leerlauf, Wake-on-LAN per Anruf
- Caddy, Docker, WireGuard und die Dienste sind dokumentiert und wiederholbar
