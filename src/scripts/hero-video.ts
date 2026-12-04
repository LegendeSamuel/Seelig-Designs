// Hero-Clip auf der Startseite (public/video/hero.mp4, 9 s Schleife).
// Das Standbild darunter ist sofort da; der Clip lädt erst nach dem Seitenaufbau
// und nur, wenn es sich lohnt: keine reduzierte Bewegung, kein Datensparmodus,
// Bildschirm mindestens 700 px breit. Außerhalb des Sichtbereichs pausiert er.

const video = document.querySelector<HTMLVideoElement>(".hero-video");
const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;

const allowed =
  video &&
  !matchMedia("(prefers-reduced-motion: reduce)").matches &&
  matchMedia("(min-width: 700px)").matches &&
  !connection?.saveData;

if (video && allowed) {
  const start = () => {
    video.src = video.dataset.src ?? "";
    video.addEventListener("playing", () => video.classList.add("is-playing"), { once: true });

    new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) void video.play().catch(() => {});
      else video.pause();
    }).observe(video);
  };

  if (document.readyState === "complete") start();
  else window.addEventListener("load", start, { once: true });
}
