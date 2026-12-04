// Lichtpunkt wie in der Kommandozentrale: setzt --mx/--my auf der Karte unter
// dem Zeiger. Das Aussehen steht in global.css ("Lichtpunkt").
// Neuer Kartentyp: Klasse hier und in den Selektorlisten in global.css ergänzen.
export const GLOW_SELECTOR =
  ".case-card, .artifact, .lab-card, .station-card, .contact-panel";

if (matchMedia("(hover: hover)").matches) {
  document.addEventListener(
    "pointermove",
    (event) => {
      if (!(event.target instanceof Element)) return;
      const card = event.target.closest<HTMLElement>(GLOW_SELECTOR);
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
      card.style.setProperty("--my", `${event.clientY - rect.top}px`);
    },
    { passive: true },
  );
}
