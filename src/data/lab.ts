import type { Badge } from "./site";

export interface LabItem {
  title: string;
  short: string;
  role: string;
  badge: Badge;
  facts: string[];
  href?: string;
  order: number;
}

export const lab: LabItem[] = [
  {
    title: "Prüfwerkzeug für KI-Formulierungen",
    short:
      "Ein Regelwerk, das typische KI-Muster in deutschen Texten findet: Floskeln, Satzschablonen, falsche Typografie.",
    role: "Regelwerk, Testkorpus, Regressionstests",
    badge: "ki",
    facts: ["550.000 Wörter getestet", "80+ Regressionstests", "Plugin für Claude und Antigravity"],
    order: 1,
  },
  {
    title: "WetterWallpaper",
    short:
      "Android-Live-Wallpaper, das aus einem Foto eine Wetterszene macht — mit Tiefenschätzung auf dem Gerät.",
    role: "Idee, Anforderungen, Test auf dem Galaxy S24 Ultra",
    badge: "ki",
    facts: ["Depth Anything V2 Small", "Open-Meteo", "Kein Upload"],
    href: "https://github.com/LegendeSamuel/WetterWallpaper",
    order: 2,
  },
  {
    title: "Heimserver und Minecraft auf Abruf",
    short:
      "Ubuntu-Server mit verschlüsselter Platte, Docker-Diensten und einem Minecraft-Server, der sich per Anruf wecken lässt.",
    role: "Einrichtung und Betrieb",
    badge: "verantwortet",
    facts: ["SSH nur per Schlüssel", "Wake-on-LAN per Whitelist", "Ruhemodus nach 30 Minuten"],
    order: 3,
  },
  {
    title: "Diese Website",
    short:
      "Design-System, Inhalte und Betrieb. Die Umsetzung entsteht mit Astro und KI-Unterstützung, jede Seite wird geprüft.",
    role: "Design, Inhalte, Betrieb",
    badge: "ki",
    facts: ["100 % statisch", "Kein Tracking", "Astro 7"],
    href: "https://github.com/LegendeSamuel/Seelig-Designs",
    order: 4,
  },
  {
    title: "VoiceStudio und photoshop-replica",
    short:
      "Nachbauten, um Aufbau, Grenzen und Entscheidungen fremder Produkte zu verstehen. Kein eigener Code, kein eigener Anteil.",
    role: "Lernprojekt",
    badge: "nachbau",
    facts: ["Fork", "Nachbau", "Kein eigener Anteil"],
    order: 5,
  },
];
