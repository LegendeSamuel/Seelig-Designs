---
title: "WetterWallpaper: das Foto wird zur Wetterszene"
short: "Ein Android-Live-Wallpaper, das aus einem eigenen Foto Himmel, Landschaft und Motiv trennt und Live-Wetter darüberlegt."
role: "Idee, Anforderungen, Test auf dem Galaxy S24 Ultra"
period: "2026"
year: 2026
metric: "3"
metricLabel: "Ebenen aus einem Foto"
badge: "ki"
status: "öffentlich"
stack:
  - Android
  - ONNX Runtime
  - Depth Anything V2
  - Open-Meteo
order: 5
featured: true
cover: "weather"
limit: "Der Code ist KI-gestützt entstanden. Die Tiefenschätzung läuft auf dem Gerät; das Foto verlässt es nicht."
link: "https://github.com/LegendeSamuel/WetterWallpaper"
linkLabel: "GitHub-Repo ansehen"
---

## Ausgangslage

Live-Wallpaper sind meist statisch. Wetter-Apps sind ein separates Fenster. Ich wollte ein Foto, das den Tag zeigt: Licht, Wetter, Jahreszeit, ohne dass das Bild auf einen Server geht.

## Meine Rolle

Verantwortet habe ich Idee und Anforderungen, getestet wurde auf dem Galaxy S24 Ultra. Die App schätzt die Tiefe des Fotos auf dem Gerät (Depth Anything V2 Small über ONNX Runtime), trennt Himmel, Landschaft und Motiv und legt Wetter von Open-Meteo, Tageszeit und Jahreszeit darüber. Der Code ist KI-gestützt entstanden.

## Die Entscheidung

Alles auf dem Gerät. Kein Upload, kein Konto, keine Cloud-Inferenz. Das Foto bleibt lokal; nur die Wetterdaten kommen von Open-Meteo.

## Ergebnis

- 3 Ebenen aus einem Foto: Himmel, Landschaft, Motiv
- Live-Wetter, Tageszeit, Jahreszeit und Widgets
- Läuft auf dem Galaxy S24 Ultra
- Öffentliches Repository
