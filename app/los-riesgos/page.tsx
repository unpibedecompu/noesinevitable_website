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
      <p className={about.p}>
        Estos{" "}
        <a
          href="https://press.un.org/en/sc/16462.doc.htm"
          target="_blank"
          rel="noopener noreferrer"
          className={about.a}
        >
          riesgos
        </a>{" "}
        se pueden resumir en:
      </p>
      <ol className={about.ol}>
        <li>
          <strong className="font-semibold text-ink">Uso indebido catastrófico:</strong> por ejemplo, terroristas que usen la IA
          para crear armas biológicas.
        </li>
        <li>
          <strong className="font-semibold text-ink">Concentración de poder:</strong> por ejemplo, que una empresa o un gobierno
          use la IA para dominar la economía o la política sin que nadie pueda
          controlarlo.
        </li>
        <li>
          <strong className="font-semibold text-ink">Pérdida de control:</strong> sistemas de IA más capaces que los humanos que
          persigan objetivos distintos a los nuestros y que no podamos apagar
          ni corregir.
        </li>
      </ol>
      <p className={about.p}>
        Cada uno de ellos es, o muy probablemente llevaría a, eventos
        catastróficos o incluso la extinción humana.
      </p>

    </AboutPageLayout>
  );
}
