---
title: "WetterWallpaper: das Foto wird zur Wetterszene"
short: "Ein Android-Live-Wallpaper, das aus einem eigenen Foto Himmel, Landschaft und Motiv trennt und Live-Wetter darüberlegt."
role: "Idee, Anforderungen, Test auf dem Galaxy S24 Ultra"
period: "Okt. – Nov. 2026"
year: 2026
metric: "3"
metricLabel: "Ebenen aus einem Foto"
badge: "ki"
status: "Open Source · Release in Vorbereitung"
stack:
  - Android (Java)
  - ONNX Runtime
  - Depth Anything V2
  - Open-Meteo
order: 5
featured: true
cover: "weather"
cv:
  title: "WetterWallpaper: das Foto wird zur Wetterszene"
  note: "Open Source, Android"
  points:
    - "Live-Wallpaper, das ein Foto in Ebenen trennt und Wetter darüberlegt"
limit: "Der Code ist KI-gestützt entstanden. Das Repo ist öffentlich; Version 1.0 und der Play Store warten noch auf meine Freigabe."
link: "https://github.com/LegendeSamuel/WetterWallpaper"
linkLabel: "GitHub-Repo ansehen"
---

## Ausgangslage

Live-Wallpaper sind meist statisch. Wetter-Apps sind ein separates Fenster. Ich wollte ein Foto, das den Tag zeigt: Licht, Wetter, Jahreszeit, ohne dass das Bild auf einen Server geht.

## Meine Rolle

Verantwortet habe ich Idee und Anforderungen, getestet wurde auf dem Galaxy S24 Ultra. Die App schätzt die Tiefe des Fotos auf dem Gerät (Depth Anything V2 Small über ONNX Runtime), trennt Himmel, Landschaft und Motiv und legt Wetter von Open-Meteo, Tageszeit und Jahreszeit darüber. Der Code ist KI-gestützt entstanden.

## Die Entscheidung

Alles auf dem Gerät. Kein Upload, kein Konto, keine Cloud-Inferenz. Das Foto bleibt lokal; Open-Meteo bekommt nur eine auf etwa einen Kilometer gerundete Position.

Das Wetter liegt auf einer Glasscheibe vor dem Bild, statt Schnee ins Foto zu malen: Unter einem Grad wachsen Eisblumen, Regentropfen wirken wie Linsen und laufen herunter.

## Ergebnis

- 3 Ebenen aus einem Foto: Himmel, Landschaft, Motiv
- Live-Wetter, Tageszeit, Jahreszeit und Widgets
- Szene in 3,4 statt 6,9 Sekunden berechnet
- Signierter Release-Build; eine Sperre hält die lizenzierte Schrift aus dem Release
- Unterlagen für den Play Store vorbereitet: Datenschutz, Data Safety, Store-Eintrag
