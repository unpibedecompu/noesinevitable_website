import type { Metadata } from "next";
import AboutPageLayout, { about } from "@/components/AboutPageLayout";
import Explanation from "@/components/Explanation";
import siteCopy from "@/data/site-copy.json";

const TITLE = `Los riesgos · ${siteCopy.pageTitle}`;
const DESCRIPTION =
  "Qué riesgos de la IA de frontera nos preocupan: uso indebido catastrófico, concentración de poder y pérdida de control.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, type: "website" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

export default function RisksPage() {
  return (
    <AboutPageLayout title="Los riesgos" href="/los-riesgos/" analyticsLocation="footer_risks">
      <Explanation />
      <p className={about.p}>Estos riesgos se pueden resumir en:</p>
      <ol className={about.ol}>
        <li>
          Uso indebido catastrófico: por ejemplo, terroristas que usen la IA
          para crear armas biológicas.
        </li>
        <li>Concentración de poder.</li>
        <li>Pérdida de control de la IA.</li>
      </ol>
      <p className={about.p}>
        Cada uno de ellos ya es, o muy probablemente llevaría a, eventos
        catastróficos o incluso la extinción humana.
      </p>
    </AboutPageLayout>
  );
}
