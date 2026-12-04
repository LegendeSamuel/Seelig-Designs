import { site } from "./site";

/**
 * Eine Quelle für Lebenslauf und Website.
 *
 * Kenntnisse, Sprachen und Engagement werden von /ueber/ importiert, damit
 * Website und PDF nicht mehr auseinanderlaufen. Die Projekte kommen aus den
 * Fallakten (`src/content/projekte/*.md`) und dem Lab (`src/data/lab.ts`);
 * dort steht je Eintrag ein `cv`-Block.
 *
 * Das PDF entsteht mit `npm run cv` aus `src/pages/cv/print.astro`.
 */

export type SkillLevel = "sehr gut" | "gut" | "Grundkenntnisse";

export interface Skill {
  area: string;
  detail: string;
  level: SkillLevel;
}

export interface Language {
  name: string;
  note: string;
  level: string;
}

export interface Engagement {
  period: string;
  title: string;
  note: string;
}

export interface Station {
  period: string;
  title: string;
  org?: string;
  note?: string;
  points?: string[];
}

/** Kenntnisse. Reihenfolge und Wortlaut gelten für Website und Lebenslauf. */
export const skills: Skill[] = [
  {
    area: "KI und Automatisierung",
    detail:
      "LLM-Pipelines, Prompt Engineering, KI-Agenten (Claude Code, OpenCode, Copilot, Antigravity), MCP und agentmemory, RAG",
    level: "sehr gut",
  },
  {
    area: "Design und Medien",
    detail: "Adobe InDesign, Premiere Pro, Fotografie, Video",
    level: "sehr gut",
  },
  {
    area: "Microsoft-Umfeld",
    detail: "Power Automate, Copilot Studio, Microsoft 365, SharePoint",
    level: "gut",
  },
  {
    area: "Web",
    detail: "HTML, CSS, WordPress, Elementor, WooCommerce",
    level: "sehr gut",
  },
  {
    area: "Projektarbeit",
    detail: "Projektmethoden, Daily Stand-ups, Dokumentation und Übergaben",
    level: "sehr gut",
  },
  {
    area: "Entwicklung",
    detail: "Python, Git, Linux, Docker",
    level: "gut",
  },
];

export const languages: Language[] = [
  { name: "Deutsch", note: "", level: "Muttersprache" },
  { name: "Englisch", note: "DAAD-Nachweis", level: "C1" },
  { name: "Französisch", note: "seit der Schule", level: "Grundkenntnisse" },
  { name: "Japanisch", note: "laufend", level: "A1" },
];

export const engagement: Engagement[] = [
  {
    period: "SoSe 2025",
    title: "Fachschaftsvorsitzender IMM",
    note: "Hochschule RheinMain",
  },
  {
    period: "SoSe 2024",
    title: "Siegerteam Medienmarketing-Wettbewerb",
    note: "Beste Präsentation unter fünf Teams",
  },
  {
    period: "2022 – 2023",
    title: "Betreuer Ferienspiele Heppenheim",
    note: "Verantwortung für Gruppen und Programm",
  },
];

const monate = [
  "Januar",
  "Februar",
  "März",
  "April",
  "Mai",
  "Juni",
  "Juli",
  "August",
  "September",
  "Oktober",
  "November",
  "Dezember",
];

const jetzt = new Date();

export const stand = `${monate[jetzt.getMonth()]} ${jetzt.getFullYear()}`;

export const cv = {
  name: "Samuel Seelig",
  /** Gleiche Zeile wie im Kopf der Website (`site.role`). */
  role: site.role,
  stand,
  summary:
    "Student International Media Management an der Hochschule RheinMain mit Praxis in KI-Automatisierung, Webprojekten und internationalem Business Development. Ich baue Agenten-Workflows und LLM-Pipelines, betreue Kundenwebsites und vermittle zwischen Kundenanforderung und technischer Umsetzung. Gesucht: Werkstudentenstelle oder Abschlussarbeit im IT-Projektmanagement oder in der KI-Beratung.",
  contact: {
    email: site.email,
    phone: site.phone,
    github: "github.com/LegendeSamuel",
    street: "Friedrich-Ebert-Straße 34",
    city: "64646 Heppenheim",
  },
  experience: [
    {
      period: "04/2024 – heute",
      title: "Werkstudent Digitale Projekte & KI-Automatisierung",
      org: "Mediengewerk, Wiesbaden",
      points: [
        "Agentische Workflows eigenverantwortlich umgesetzt, von der Konzeption bis zum Debugging: Recherche, Datenanalyse, Content-Produktion und Ausschreibungsbearbeitung",
        "Ausschreibungen: Extraktion und GO/NO-GO-Bewertung zuerst in Power Automate und Copilot Studio, dann Umstieg auf einen lokalen Coding-Agenten. Erste Runde: 5 Vergaben geprüft, 3 vollständige Angebotspakete erstellt, Bearbeitung in Minuten pro Vergabe",
        "Architekturanalyse des Chatbots wiesbaden.chat: 97 von 100 echten Bürgeranfragen blieben unbeantwortet. Ursachen gefunden und Roadmap in fünf Phasen erstellt",
        "Betreuung von Kundenwebsites (WordPress, Elementor, WooCommerce), u. a. Resilient Values, DEFINO, Feminance und Vanessa Jung Guitar. Einweisung der Kunden in die Inhaltspflege",
        "Einheitliche Projektdokumentation, mit der verschiedene KI-Agenten an allen Kundenprojekten arbeiten können. Aufbau der GitHub-Organisation der Agentur",
        "Printmedien, Social Media, Foto- und Videoproduktion",
      ],
    },
    {
      period: "04/2026 – 08/2026",
      title: "Praktikum Business Development & International Marketing",
      org: "LARK AI Solutions, Łódź (remote, Vollzeit)",
      points: [
        "Go-to-Market einer KI-Sprachlernplattform (White-Label) für Content-Creator, zuerst im DACH-Raum, danach in weiteren Märkten",
        "Akquiseprozess von Grund auf aufgebaut: Qualifizierungskriterien, Prospect-Liste, Outreach, Video-Calls auf Englisch über mehrere Zeitzonen, Follow-up",
        "Schnittstelle zum Entwicklungsteam: Marktfeedback in Produktanforderungen übersetzt",
        "KI-Implementierung: Workflows in Power Automate und Copilot Studio, Fehleranalyse für Kollegen. RAG-Chatbot mitentwickelt (Chunking, Vektorisierung, gestufte Antwortlogik)",
        "Lokal gehostete Modelle mit EU-gehosteter Azure-AI verglichen: Antwortqualität, Token-Kosten, DSGVO",
      ],
    },
    {
      period: "2019 – heute",
      title: "Inhaber",
      org: "Seelig Designs, Heppenheim",
      note: "Fotografie, Printdesign und Websites für bisher 5 Kunden",
    },
    {
      period: "10/2022 – 02/2024",
      title: "Verkäufer (Teilzeit)",
      org: "Aldi SE & Co. KG",
    },
    {
      period: "04/2020 – 06/2022",
      title: "Freelance Mediendesigner und Fotograf",
      org: "FuPer GbR",
      note: "Printprodukte, Eventfotografie und -video, Bild- und Videobearbeitung",
    },
    {
      period: "07/2021",
      title: "Praktikum Web- und Mediendesign, 3 Wochen",
      org: "Diaratio Technologie GmbH, Schwetzingen",
    },
  ] satisfies Station[],
  education: [
    {
      period: "2023 – vsl. 2027",
      title: "B.Sc. International Media Management",
      org: "Hochschule RheinMain, Wiesbaden",
      note: "Schwerpunkte: Projektmanagement, Organisation und Personal, Webtechnologien, Marketing",
    },
    {
      period: "09/2025 – 12/2025",
      title: "Auslandssemester (Erasmus+)",
      org: "Robert Gordon University, Aberdeen",
      note: "Digital Interaction & UX, Project Methods and Management, Studio Production",
      points: [
        "Musikvideo als Director of Photography und Lead Editor, 6-köpfiges Team, Grade A",
      ],
    },
    {
      period: "2022 – 2023",
      title: "Studium Technische Chemie, ohne Abschluss",
      org: "Hochschule Darmstadt",
    },
    {
      period: "2022",
      title: "Abitur, Note 1,8",
      org: "Karl-Kübel-Schule, Bensheim",
    },
    {
      period: "laufend",
      title: "Python",
      org: "boot.dev, Backend Developer Path",
    },
  ] satisfies Station[],
  interests: [
    "Self-Hosting",
    "Fotografie",
    "Strategie- und Rollenspiele (Fire Emblem, Monster Hunter)",
  ],
  misc: ["Führerschein Klasse B"],
  reference: {
    name: "Yannick Zirngibl",
    role: "Geschäftsführender Inhaber, Mediengewerk",
    phone: "+49 611 16870279",
    email: "info@mediengewerk.de",
  },
  samples: {
    url: "https://seelig-designs.eu/",
    label: "seelig-designs.eu",
  },
};
