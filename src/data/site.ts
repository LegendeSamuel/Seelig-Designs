export const site = {
  name: "Samuel Seelig",
  label: "Seelig Designs",
  role: "Digitale Projekte · KI-Automatisierung · Betrieb",
  title: "Samuel Seelig — Digitale Projekte, KI-Automatisierung und Fotografie",
  description:
    "Samuel Seelig: Projektmanagement, KI-Automatisierung und Betrieb. Fallakten, Fotografie und ein ehrlicher Blick auf das, was ich kann — und was nicht.",
  email: "info@seelig-designs.eu",
  phone: "+49 1520 4664069",
  phoneHref: "tel:+4915204664069",
  whatsapp: "https://wa.me/4915204664069",
  github: "https://github.com/LegendeSamuel",
  instagram: "https://www.instagram.com/samuel.seelig/",
  pexels: "https://www.pexels.com/de-de/@samuel-seelig-5998373/",
  location: "Heppenheim",
  availability: "ab sofort",
  remote: "remote möglich",
  english: "Englisch C1",
  cv: "/cv/Samuel-Seelig-Lebenslauf.pdf",
  nav: [
    { href: "/arbeiten/", label: "Arbeiten" },
    { href: "/fotografie/", label: "Fotografie" },
    { href: "/lab/", label: "Lab" },
    { href: "/ueber/", label: "Über" },
    { href: "/kontakt/", label: "Kontakt" },
  ],
} as const;

export type Badge = "verantwortet" | "ki" | "nachbau";

export const badgeLabels: Record<Badge, string> = {
  verantwortet: "Verantwortet",
  ki: "KI-gestützt",
  nachbau: "Nachbau",
};
