// Fotoleiste auf der Startseite: native Scroll-Leiste mit Scroll-Snap.
// Das Skript ergänzt nur: Vor/Zurück-Buttons, Ziehen mit der Maus und eine
// Statusmeldung für Screenreader. Ohne Skript bleibt die Leiste wisch- und
// scrollbar. Markup: src/pages/index.astro ([data-photo-strip]).

const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");

for (const root of document.querySelectorAll<HTMLElement>("[data-photo-strip]")) {
  const track = root.querySelector<HTMLElement>(".photo-strip");
  const prev = root.querySelector<HTMLButtonElement>('[data-direction="previous"]');
  const next = root.querySelector<HTMLButtonElement>('[data-direction="next"]');
  const status = root.querySelector<HTMLElement>('[role="status"]');
  if (!track || !prev || !next) continue;

  const slides = [...track.children] as HTMLElement[];
  let pending: number | null = null;
  let settledIndex = -1;

  const behavior = (): ScrollBehavior => (reduceMotion.matches ? "auto" : "smooth");

  const targetLeft = (slide: HTMLElement) =>
    slide.offsetLeft + slide.offsetWidth / 2 - track.clientWidth / 2;

  const nearest = () => {
    const center = track.scrollLeft + track.clientWidth / 2;
    let best = 0;
    let bestDistance = Infinity;
    slides.forEach((slide, index) => {
      const distance = Math.abs(slide.offsetLeft + slide.offsetWidth / 2 - center);
      if (distance < bestDistance) {
        bestDistance = distance;
        best = index;
      }
    });
    return best;
  };

  const scrollToIndex = (index: number) => {
    pending = index;
    track.scrollTo({ left: targetLeft(slides[index]), behavior: behavior() });
  };

  const go = (step: number) => {
    const base = pending ?? nearest();
    const index = Math.min(slides.length - 1, Math.max(0, base + step));
    if (index !== base) scrollToIndex(index);
  };

  const settle = () => {
    pending = null;
    const max = track.scrollWidth - track.clientWidth;
    const atStart = track.scrollLeft <= 1;
    const atEnd = track.scrollLeft >= max - 1;
    const focused = document.activeElement;

    prev.disabled = atStart;
    next.disabled = atEnd;
    // Fokus nicht verlieren, wenn der gerade benutzte Button deaktiviert wird.
    if (focused === prev && atStart && !atEnd) next.focus();
    if (focused === next && atEnd && !atStart) prev.focus();

    const index = nearest();
    if (status && settledIndex !== -1 && index !== settledIndex) {
      const caption = slides[index].querySelector("figcaption")?.textContent ?? "";
      status.textContent = `Foto ${index + 1} von ${slides.length}: ${caption}`;
    }
    settledIndex = index;
  };

  prev.addEventListener("click", () => go(-1));
  next.addEventListener("click", () => go(1));

  if ("onscrollend" in window) {
    track.addEventListener("scrollend", settle);
  } else {
    let timer = 0;
    track.addEventListener("scroll", () => {
      clearTimeout(timer);
      timer = window.setTimeout(settle, 120);
    });
  }

  // Ziehen mit der Maus (Touch scrollt nativ).
  let dragStartX = 0;
  let dragStartLeft = 0;
  let dragging = false;

  track.addEventListener("pointerdown", (event) => {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    dragging = true;
    dragStartX = event.clientX;
    dragStartLeft = track.scrollLeft;
    track.classList.add("is-dragging");
    track.setPointerCapture(event.pointerId);
  });

  track.addEventListener("pointermove", (event) => {
    if (!dragging) return;
    track.scrollLeft = dragStartLeft - (event.clientX - dragStartX);
  });

  const endDrag = () => {
    if (!dragging) return;
    dragging = false;
    track.classList.remove("is-dragging");
    scrollToIndex(nearest());
  };
  track.addEventListener("pointerup", endDrag);
  track.addEventListener("pointercancel", endDrag);

  new ResizeObserver(settle).observe(track);
  settle();
}
