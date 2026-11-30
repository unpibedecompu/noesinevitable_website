import type { Metadata } from "next";
import AboutPageLayout, { about } from "@/components/AboutPageLayout";
import siteCopy from "@/data/site-copy.json";

const TITLE = `Recursos · ${siteCopy.pageTitle}`;
const DESCRIPTION =
  "Fuentes y lecturas sobre los riesgos de la IA de frontera en las que se basa No Es Inevitable.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, type: "website" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

/**
 * Todas las fuentes del sitio. El orden está pendiente de revisar con el
 * dueño. Ninguna tiene versión oficial en español por ahora.
 */
const SOURCES = [
  {
    label: "Informe Internacional sobre Seguridad de la IA 2026",
    note: "resumen ejecutivo, en inglés",
    href: "https://internationalaisafetyreport.org/publication/2026-report-executive-summary",
  },
  {
    label: "Yoshua Bengio ante el Consejo de Seguridad de la ONU",
    note: "septiembre de 2026, en inglés",
    href: "https://press.un.org/en/sc/16462.doc.htm",
  },
  {
    label: "Declaración sobre el riesgo de la IA",
    note: "Center for AI Safety, 2023, en inglés",
    href: "https://safe.ai/work/statement-on-ai-risk",
  },
];

export default function ResourcesPage() {
  return (
    <AboutPageLayout title="Recursos" href="/recursos/" analyticsLocation="footer_resources">
      <ul className={about.ul}>
        {SOURCES.map((s) => (
          <li key={s.href}>
            <a href={s.href} target="_blank" rel="noopener noreferrer" className={about.a}>
              {s.label}
            </a>{" "}
            <span className="text-ink/50">({s.note})</span>
          </li>
        ))}
      </ul>
    </AboutPageLayout>
  );
}
