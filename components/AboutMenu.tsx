"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ABOUT_PAGES } from "@/lib/about-pages";

// "Inicio" (la home, que también se titula "Sobre esta iniciativa") va sólo
// en el desplegable; el pie de las páginas ya tiene "← Volver al inicio".
const MENU_ITEMS = [{ href: "/", label: "Inicio" }, ...ABOUT_PAGES];

/**
 * Botón "Sobre esta iniciativa ▾" de la TopBar. Abre la lista de páginas de
 * `ABOUT_PAGES`. En mobile el panel ocupa todo el ancho debajo de la barra
 * (se posiciona contra el `<nav>`, que es `sticky`); desde `sm` es un
 * desplegable chico alineado al botón. Se cierra con click afuera, Escape o
 * al navegar.
 */
export default function AboutMenu() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const active = MENU_ITEMS.some((pg) => pg.href === pathname);

  return (
    <div ref={ref} className="sm:relative">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="about-menu"
        onClick={() => setOpen((o) => !o)}
        className={`flex items-center gap-1 whitespace-nowrap rounded-full border px-2.5 py-1.5 text-[11px] font-semibold text-ink transition hover:border-ink/40 hover:bg-white sm:px-4 sm:py-2 sm:text-sm ${
          open || active ? "border-ink/40 bg-white" : "border-ink/20"
        }`}
      >
        Sobre esta iniciativa
        <svg
          aria-hidden="true"
          viewBox="0 0 12 12"
          className={`h-2.5 w-2.5 transition-transform sm:h-3 sm:w-3 ${open ? "rotate-180" : ""}`}
        >
          <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {open && (
        <ul
          id="about-menu"
          className="absolute inset-x-0 top-full border-b border-ink/10 bg-[#f7f7f5] px-4 py-2 shadow-md sm:inset-x-auto sm:right-0 sm:top-full sm:mt-2 sm:w-56 sm:rounded-2xl sm:border sm:bg-white sm:p-1.5"
        >
          {MENU_ITEMS.map((pg) => {
            const current = pg.href === pathname;
            return (
              <li key={pg.href}>
                <Link
                  href={pg.href}
                  aria-current={current ? "page" : undefined}
                  className={`block rounded-xl px-3 py-3 text-base font-semibold transition hover:bg-ink/5 sm:py-2 sm:text-sm ${
                    current ? "text-accent-dark" : "text-ink"
                  }`}
                >
                  {pg.label}
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
