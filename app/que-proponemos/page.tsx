import type { Metadata } from "next";
import Link from "next/link";
import AboutPageLayout, { about } from "@/components/AboutPageLayout";
import siteCopy from "@/data/site-copy.json";

const TITLE = `Qué proponemos · ${siteCopy.pageTitle}`;
const DESCRIPTION =
  "Los acuerdos internacionales que impulsamos para frenar el desarrollo de IA que supere a los humanos en todas las tareas, y cómo trabajamos para lograrlos.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, type: "website" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

export default function ProposalPage() {
  return (
    <AboutPageLayout title="Qué proponemos" href="/que-proponemos/" analyticsLocation="footer_proposal">
      <p className={about.p}>
        La implementación de acuerdos internacionales, similares al Tratado de No
        Proliferación de Armas Nucleares, que prohíban el desarrollo de
        sistemas de IA totalmente autónomos que superen a los humanos en todas
        las tareas.
      </p>
      <p className={about.p}>
        Como camino hacia esos acuerdos, tomamos como referencia tratados
        impulsados por potencias medias, como el Tratado de Ottawa sobre minas
        antipersonales.
      </p>
      <p className={about.p}>
        Si, en cambio, otro actor, como una gran potencia, propone un tratado
        efectivo, nuestro objetivo es que los países hispanohablantes lo
        apoyen.
      </p>

      <h2 className={about.h2}>Cómo lo hacemos</h2>
      <p className={about.p}>Para eso realizamos acciones que buscan:</p>
      <ol className={about.ol}>
        <li>
          Informar a las personas relevantes del proceso democrático sobre los
          riesgos existenciales de la IA, para que implementen medidas que los
          reduzcan.
        </li>
        <li>
          Comunicar los riesgos existenciales de la IA al público general y
          orientar a las personas para que tomen{" "}
          <Link href="/contacta-representantes/" className={about.a}>
            acciones costo-efectivas
          </Link>{" "}
          para reducirlos.
        </li>
      </ol>
      <p className={about.p}>
        Nuestro trabajo se enfoca principalmente en los países
        hispanohablantes.
      </p>

      <h2 className={about.h2}>Estrategia</h2>
      <p className={about.p}>Para lograrlo:</p>
      <ol className={about.ol}>
        <li>
          Facilitamos que cualquier persona pueda{" "}
          <Link href="/contacta-representantes/" className={about.a}>
            expresarles a sus representantes su preocupación por los riesgos
            existenciales de la IA
          </Link>
          .
        </li>
        <li>
          Nos reunimos con personas relevantes del proceso democrático para
          informarlas sobre los riesgos existenciales de la IA y cómo
          reducirlos.
        </li>
        <li>
          Contactamos a creadores de contenido reconocidos y a medios masivos para
          informar a la población sobre los riesgos existenciales de la IA y sobre
          cómo mitigarlos.
        </li>
      </ol>
    </AboutPageLayout>
  );
}
