---
title: "Heimserver und Minecraft auf Abruf"
short: "Ein Laptop als 24/7-Server für Dokumente und Agent-Hub, dazu drei Minecraft-Welten auf dem PC, die per Anruf aufwachen."
role: "Einrichtung, Sicherheit und Betrieb"
period: "2026"
year: 2026
metric: "1"
metricLabel: "Anruf weckt den Spiele-PC"
badge: "verantwortet"
status: "live · privat"
stack:
  - Ubuntu Server
  - LUKS
  - WireGuard
  - Caddy
  - Docker
  - Paperless
  - baresip
order: 2
featured: true
cover: "server"
cv:
  title: "Heimserver und Minecraft auf Abruf"
  note: "privat"
  points:
    - "Ubuntu Server mit LUKS, Docker und WireGuard; Spiele-PC wacht per Anruf auf"
limit: "Ein Laptop, ein Standort, kein Rechenzentrum und kein Hochverfügbarkeits-Setup. Ein Backup mit Wiederherstellungstest fehlt noch; bis dahin liegen keine echten Dokumente in Paperless. Das Repo ist privat."
---

## Ausgangslage

Dokumente und der Agent-Hub sollten 24/7 laufen, ohne Cloud-Kosten. Persönliche Dokumente dürfen das Haus nicht verlassen. Freunde wollten Minecraft spielen, ohne dass der PC Tag und Nacht läuft oder ich ihn jedes Mal anschalten muss.

## Meine Rolle

Ich habe den Heimserver auf einem Samsung Galaxy Book 2 mit 8 GB RAM aufgesetzt: Ubuntu Server 26.04.1 LTS mit Livepatch, vollverschlüsselte SSD (LUKS), feste IP, WireGuard, Caddy mit Wildcard-TLS über Cloudflare DNS-01 und Docker für Paperless, agentmemory, Kommandozentrale und Share-Collector.

Minecraft läuft getrennt auf dem PC unter einem eigenen Konto ohne Admin-Rechte: eine öffentliche Vanilla-Welt, ein Modpack mit 116 Mods und eine Cobblemon-Welt, dazu eine 3D-Webkarte und ein eigenes Web-Panel. Schläft der PC, rufen Freunde eine Festnetznummer an. Der Server lehnt den Anruf kostenlos ab und weckt den PC per Wake-on-LAN, aber nur für freigeschaltete Nummern.

## Die Entscheidung

Selbst hosten statt mieten, WireGuard selbst betreiben statt Tailscale. Der Dokumentenserver hat nach außen nur einen Port, den VPN-Zugang. Freigegeben ist sonst nur der öffentliche Minecraft-Port zum PC. Ins Heimnetz kommt man über WireGuard, eng geschnitten auf einzelne Adressen und Ports. Einen breiteren Vorschlag eines Agenten habe ich abgelehnt.

Mods kommen nur von Modrinth, mit festen Versionen und nie am Erscheinungstag. Jede dieser Entscheidungen ist datiert dokumentiert.

## Ergebnis

- Dokumentenserver mit einem einzigen Port nach außen, Docker nur mit sudo
- Drei Minecraft-Welten mit Whitelist; die Dienste laufen ohne Admin-Rechte
- Wecker per Anruf seit November 2026 in Betrieb, mit Sperre gegen Dauerwecken
- Sicherheits-Check mit 13 Punkten, Entscheidungen und Runbooks im Repo
- Nächster Schritt: Backup mit Wiederherstellungstest, danach echte Dokumente
