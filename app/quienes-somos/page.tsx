import type { Metadata } from "next";
import AboutPageLayout, { about, Pending } from "@/components/AboutPageLayout";
import siteCopy from "@/data/site-copy.json";

const TITLE = `Quiénes somos · ${siteCopy.pageTitle}`;
const DESCRIPTION =
  "Quiénes estamos detrás de No Es Inevitable, cómo nos financiamos y cómo contactarnos.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, type: "website" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

export default function AboutUsPage() {
  return (
    <AboutPageLayout title="Quiénes somos" href="/quienes-somos/" analyticsLocation="footer_about">
      <p className={about.p}>
        {siteCopy.pageTitle} te ayuda a escribirle a tus representantes
        políticos para expresarles tu preocupación por el desarrollo acelerado
        de la IA de frontera.
      </p>

      <h2 className={about.h2}>Equipo</h2>
      <Pending>quién está detrás de la iniciativa (nombre o nombres, país).</Pending>

      <h2 className={about.h2}>Independencia y financiamiento</h2>
      <Pending>
        cómo se financia la iniciativa y una línea sobre independencia de
        empresas de IA y de partidos políticos.
      </Pending>

      <h2 className={about.h2}>Contacto</h2>
      <Pending>dirección de mail para prensa, despachos y público general.</Pending>
    </AboutPageLayout>
  );
}
