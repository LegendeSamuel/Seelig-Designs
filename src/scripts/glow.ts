// Lichtpunkt wie in der Kommandozentrale, aber über die ganze Seite.
//
// 1. Seitenlicht: ein weicher Amber-Schein (.cursor-light) folgt dem Zeiger
//    überall. Über Fotos wird er schwächer, über dem Amber-Footer und in
//    Dialogen blendet er aus. Zonen: LIGHT_ZONES unten, eigene Bereiche per
//    data-licht="weich" oder data-licht="aus" im Markup.
// 2. Kartenschein: auf Karten (GLOW_SELECTOR) zusätzlich ein stärkerer Schein
//    innerhalb der Karte über --mx/--my. Aussehen in global.css ("Lichtpunkt").
//
// Neuer Kartentyp: Klasse hier und in den Selektorlisten in global.css ergänzen.

export const GLOW_SELECTOR =
  ".case-card, .artifact, .lab-card, .station-card, .contact-panel";

const LIGHT_ZONES: Array<[selector: string, opacity: number]> = [
  ['[data-licht="aus"], dialog, .site-footer', 0],
  [
    '[data-licht="weich"], img, video, .hero-backdrop, .statement-backdrop, .landscape-interlude, .photo-strip, .gallery-masonry, .hero-portrait',
    0.35,
  ],
];

const finePointer = matchMedia("(hover: hover) and (pointer: fine)");

if (finePointer.matches) {
  const light = document.createElement("div");
  light.className = "cursor-light";
  light.setAttribute("aria-hidden", "true");
  document.body.append(light);

  let x = 0;
  let y = 0;
  let frame = 0;
  let lastTarget: Element | null = null;

  const zoneOpacity = (target: Element): number => {
    for (const [selector, opacity] of LIGHT_ZONES) {
      if (target.closest(selector)) return opacity;
    }
    return 1;
  };

  const paint = () => {
    frame = 0;
    light.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };

  document.addEventListener(
    "pointermove",
    (event) => {
      if (event.pointerType !== "mouse" && event.pointerType !== "pen") return;
      x = event.clientX;
      y = event.clientY;
      if (!frame) frame = requestAnimationFrame(paint);

      const target = event.target instanceof Element ? event.target : null;
      if (!target) return;

      if (target !== lastTarget) {
        lastTarget = target;
        light.style.opacity = String(zoneOpacity(target));
      }

      const card = target.closest<HTMLElement>(GLOW_SELECTOR);
      if (card) {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${x - rect.left}px`);
        card.style.setProperty("--my", `${y - rect.top}px`);
      }
    },
    { passive: true },
  );

  // Zeiger verlässt das Fenster: Licht ausblenden.
  document.documentElement.addEventListener("pointerleave", () => {
    lastTarget = null;
    light.style.opacity = "0";
  });
}
