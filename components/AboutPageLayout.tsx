import type { ReactNode } from "react";
import Link from "next/link";
import SocialIcons from "@/components/SocialIcons";
import { ABOUT_PAGES } from "@/lib/about-pages";

/** Clases compartidas por el texto de las páginas "Sobre esta iniciativa". */
export const about = {
  p: "mt-3 text-base text-ink/70",
  h2: "mt-10 text-xl font-bold leading-tight sm:text-2xl",
  ol: "mt-3 list-decimal space-y-2 pl-6 text-base text-ink/70 marker:font-semibold marker:text-accent-dark",
  ul: "mt-3 list-disc space-y-2 pl-6 text-base text-ink/70 marker:text-accent-dark",
  a: "font-medium text-accent-dark underline underline-offset-2",
};

/**
 * Marco común: título, contenido, botón al formulario y pie con links a las
 * otras páginas del menú. `analyticsLocation` va en el evento de las redes
 * sociales del pie.
 */
export default function AboutPageLayout({
  title,
  href,
  analyticsLocation,
  children,
}: {
  title: string;
  href: string;
  analyticsLocation: string;
  children: ReactNode;
}) {
  const others = ABOUT_PAGES.filter((pg) => pg.href !== href);
  return (
    <main className="mx-auto max-w-2xl px-4 pb-16 pt-8 sm:pt-12">
      <header>
        <h1 className="text-3xl font-bold leading-tight sm:text-4xl">{title}</h1>
      </header>

      <article>{children}</article>

      <Link
        href="/contacta-representantes/"
        className="mt-10 inline-block rounded-full bg-accent px-4 py-2 text-sm font-semibold text-ink transition hover:bg-accent-dark"
      >
        Escríbeles a tus representantes →
      </Link>

      <footer className="mt-12 border-t border-ink/10 pt-6 text-xs text-ink/50">
        <nav aria-label="Sobre esta iniciativa" className="flex flex-wrap gap-x-4 gap-y-2">
          {others.map((pg) => (
            <Link key={pg.href} href={pg.href} className="font-semibold text-accent-dark underline">
              {pg.label}
            </Link>
          ))}
        </nav>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <Link href="/" className="font-semibold text-accent-dark underline">
            ← Volver al inicio
          </Link>
          <SocialIcons location={analyticsLocation} />
        </div>
      </footer>
    </main>
  );
}

/**
 * Aviso visible de contenido que falta completar. Sólo para la rama de
 * trabajo: no mergear a `master` con placeholders.
 */
export function Pending({ children }: { children: ReactNode }) {
  return (
    <p className="mt-3 rounded-xl border border-dashed border-accent-dark/50 bg-accent/10 px-4 py-3 text-sm text-ink/70">
      <strong className="font-semibold text-accent-dark">Pendiente:</strong> {children}
    </p>
  );
}
