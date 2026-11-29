import type { Metadata } from "next";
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
        Impulsamos acuerdos internacionales, similares al Tratado de No
        Proliferación de Armas Nucleares, que prohíban el desarrollo de
        sistemas de IA totalmente autónomos que superen a los humanos en todas
        las tareas.
      </p>
      <p className={about.p}>
        Como camino hacia esos acuerdos, tomamos como referencia tratados
        impulsados por potencias medias, como el Tratado de Ottawa sobre minas
        antipersonales y el Protocolo de Montreal sobre los CFC (sustancias
        químicas que dañan la capa de ozono).
      </p>
      <p className={about.p}>
        Si, en cambio, otro actor, como una gran potencia, propone un tratado
        efectivo, nuestro objetivo es que los países hispanohablantes lo
        apoyen.
      </p>

      <h2 className={about.h2}>Estrategia</h2>
      <p className={about.p}>Para lograr estos objetivos, {siteCopy.pageTitle}:</p>
      <ol className={about.ol}>
        <li>
          Capacita a la ciudadanía para explicarles a sus legisladores los
          riesgos existenciales de la IA.
        </li>
        <li>
          Contacta a creadores de contenido reconocidos y a medios masivos para
          generar conciencia sobre los riesgos existenciales de la IA y sobre
          cómo mitigarlos.
        </li>
      </ol>
    </AboutPageLayout>
  );
}
