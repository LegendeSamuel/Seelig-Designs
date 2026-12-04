import type { Badge } from "./site";

export interface LabItem {
  id: string;
  title: string;
  short: string;
  role: string;
  badge: Badge;
  facts: string[];
  visibility: "public" | "private" | "local" | "study";
  visibilityNote: string;
  href?: string;
  hrefLabel?: string;
  caseHref?: string;
  order: number;
}

export const lab: LabItem[] = [
  {
    id: "agent-kit",
    title: "agent-kit",
    short:
      "Geteilte Regeln, Skills und Dokumentation, damit Claude, OpenCode, Copilot und Antigravity denselben Stand teilen.",
    role: "Wissensarchitektur, Skills, Sync",
    badge: "verantwortet",
    facts: ["7 eigene Skills", "Multi-Agent", "Shared Docs"],
    visibility: "private",
    visibilityNote: "Privates Repo · enthält Server-Setup und interne Abläufe",
    order: 1,
  },
  {
    id: "finanz-dashboard",
    title: "Finanz-Dashboard",
    short:
      "Eigene Haushalts- und Finanzübersicht mit strikter Trennung von App-Code, privaten Regeln und lokalen Sicherungen.",
    role: "Anforderungen, Datenmodell, Sicherheitsabnahme",
    badge: "ki",
    facts: ["Firebase", "Secret-Hygiene", "Nur privat"],
    visibility: "private",
    visibilityNote: "Privates Repo · Schutz persönlicher Finanzdaten",
    order: 2,
  },
  {
    id: "share-collector",
    title: "Share-Collector",
    short:
      "Kleiner Heimnetz-Dienst, der geteilte Links nach Rubriken in SQLite sammelt und für die Auswertung exportiert.",
    role: "Workflow-Idee, Spezifikation, Betrieb",
    badge: "ki",
    facts: ["Python + SQLite", "HTTP Shortcuts", "Nur im Heimnetz"],
    visibility: "local",
    visibilityNote: "Läuft ausschließlich im eigenen VPN",
    order: 3,
  },
  {
    id: "seelig-tv-os",
    title: "Seelig TV OS",
    short:
      "Minimalistisches Smart-TV-Dashboard für Samsung Tizen. Pausiert, weil die passende Test-Hardware fehlt.",
    role: "Gestaltungsidee, Prototyp",
    badge: "ki",
    facts: ["Tizen", "Eigenes Design", "Pausiert"],
    visibility: "private",
    visibilityNote: "Privates Repo · pausiert mangels Ziel-Hardware",
    order: 4,
  },
  {
    id: "seelig-designs",
    title: "Diese Website",
    short:
      "Design-System, Fallakten und Fotogalerie in Astro. Statisch gebaut, ohne Tracking und ohne Drittanbieter-Cookies.",
    role: "Design, Inhalte, Betrieb",
    badge: "ki",
    facts: ["Astro", "100 % statisch", "Kein Tracking"],
    visibility: "public",
    visibilityNote: "Öffentliches Repo",
    href: "https://github.com/LegendeSamuel/Seelig-Designs",
    hrefLabel: "GitHub-Repo ansehen",
    order: 5,
  },
  {
    id: "slopcheck",
    title: "slopcheck",
    short:
      "Prüfwerkzeug für KI-typische Formulierungen in deutschen und englischen Texten: Floskeln, Satzschablonen, falsche Typografie, unbelegte Zahlen.",
    role: "Regelwerk, Testfälle, Pflege",
    badge: "ki",
    facts: ["550.000 Wörter getestet", "80+ Regressionstests", "Plugin für Claude und Antigravity"],
    visibility: "private",
    visibilityNote: "Privates Repo · Werkzeug für eigene Texte",
    order: 7,
  },
  {
    id: "nachbauten",
    title: "VoiceStudio und photoshop-replica",
    short:
      "Reine Lern- und Nachbaustudien, um Architektur, Tooling und Grenzen komplexer Desktop-Apps zu verstehen. Kein eigenes Produkt.",
    role: "Lernprojekt & Architektur-Analyse",
    badge: "nachbau",
    facts: ["Upstream-Klon / Nachbau", "Archiviert", "Kein eigener Produktanspruch"],
    visibility: "study",
    visibilityNote: "Lernstudie · kein eigener Code-Anspruch",
    order: 6,
  },
];
