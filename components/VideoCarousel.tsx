"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export type CarouselVideo = { id: string; title: string; channel: string };

/**
 * Carrusel de videos de YouTube con efecto de profundidad: el video del
 * centro queda adelante (tamaño y opacidad completos) y los de los costados se
 * achican y se apagan a medida que se alejan. Muestra la miniatura y recién
 * carga el iframe (youtube-nocookie) cuando el usuario aprieta play.
 */
export default function VideoCarousel({ videos }: { videos: CarouselVideo[] }) {
  const track = useRef<HTMLUListElement>(null);
  const items = useRef<(HTMLLIElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState<string | null>(null);

  // Escala, opacidad y z-index de cada video según su distancia al centro.
  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const center = el.scrollLeft + el.clientWidth / 2;
    let closest = 0;
    let best = Infinity;
    items.current.forEach((li, i) => {
      if (!li) return;
      const offset = li.offsetLeft + li.offsetWidth / 2 - center;
      const d = Math.min(Math.abs(offset) / li.offsetWidth, 2);
      li.style.transform = `scale(${1 - d * 0.18})`;
      li.style.opacity = String(1 - d * 0.4);
      li.style.zIndex = String(10 - Math.round(d * 4));
      if (Math.abs(offset) < best) {
        best = Math.abs(offset);
        closest = i;
      }
    });
    setActive(closest);
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    update();
    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [update]);

  // Si el video que se reproduce deja de estar al frente, se corta.
  useEffect(() => {
    if (playing && videos[active]?.id !== playing) setPlaying(null);
  }, [active, playing, videos]);

  const goTo = (i: number) => {
    const el = track.current;
    const li = items.current[i];
    if (!el || !li) return;
    el.scrollTo({ left: li.offsetLeft + li.offsetWidth / 2 - el.clientWidth / 2, behavior: "smooth" });
  };

  const arrow =
    "absolute top-[calc(50%-1.5rem)] z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/80 text-xl text-ink shadow-lg ring-1 ring-ink/10 backdrop-blur transition hover:bg-accent disabled:pointer-events-none disabled:opacity-0 sm:flex";

  return (
    <div className="relative mt-6">
      <button
        type="button"
        aria-label="Video anterior"
        disabled={active === 0}
        onClick={() => goTo(active - 1)}
        className={`${arrow} left-0`}
      >
        ‹
      </button>
      <ul
        ref={track}
        className="-mx-4 flex snap-x snap-mandatory overflow-x-auto px-[6%] py-2 [scrollbar-width:none] sm:px-[10%] [&::-webkit-scrollbar]:hidden"
      >
        {videos.map((v, i) => (
          <li
            key={v.id}
            ref={(node) => {
              items.current[i] = node;
            }}
            className="relative w-[88%] shrink-0 snap-center transition-[transform,opacity] duration-150 ease-out will-change-transform sm:w-[80%]"
          >
            <div className="relative aspect-video overflow-hidden rounded-2xl bg-ink shadow-xl shadow-ink/20">
              {playing === v.id ? (
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0`}
                  title={v.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="absolute inset-0 h-full w-full"
                />
              ) : (
                <button
                  type="button"
                  onClick={() => (i === active ? setPlaying(v.id) : goTo(i))}
                  aria-label={i === active ? `Reproducir: ${v.title}` : `Ir al video: ${v.title}`}
                  className="group absolute inset-0"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element -- export estático, sin optimizador */}
                  <img
                    src={`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
                  <svg
                    viewBox="0 0 68 48"
                    aria-hidden="true"
                    className={`absolute left-1/2 top-1/2 h-12 w-[68px] -translate-x-1/2 -translate-y-1/2 drop-shadow-lg transition group-hover:scale-110 ${
                      i === active ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    {/* Botón de play de YouTube */}
                    <path
                      d="M66.52 7.74c-.78-2.93-2.49-5.41-5.42-6.19C55.79.13 34 0 34 0S12.21.13 6.9 1.55C3.97 2.33 2.27 4.81 1.48 7.74.06 13.05 0 24 0 24s.06 10.95 1.48 16.26c.78 2.93 2.49 5.41 5.42 6.19C12.21 47.87 34 48 34 48s21.79-.13 27.1-1.55c2.93-.78 4.64-3.26 5.42-6.19C67.94 34.95 68 24 68 24s-.06-10.95-1.48-16.26z"
                      fill="#ff0033"
                    />
                    <path d="M45 24 27 14v20" fill="#fff" />
                  </svg>
                </button>
              )}
            </div>
            <div className={`mt-3 text-center transition-opacity duration-300 ${i === active ? "opacity-100" : "opacity-0"}`}>
              <p className="text-sm font-semibold text-ink/70">{v.channel}</p>
            </div>
          </li>
        ))}
      </ul>
      <button
        type="button"
        aria-label="Video siguiente"
        disabled={active === videos.length - 1}
        onClick={() => goTo(active + 1)}
        className={`${arrow} right-0`}
      >
        ›
      </button>

      <div className="mt-2 flex justify-center gap-1.5">
        {videos.map((v, i) => (
          <button
            key={v.id}
            type="button"
            aria-label={`Ir al video ${i + 1}`}
            onClick={() => goTo(i)}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === active ? "w-6 bg-accent-dark" : "w-1.5 bg-ink/20 hover:bg-ink/40"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
