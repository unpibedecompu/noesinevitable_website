import type { Metadata } from "next";
import AboutPageLayout, { about } from "@/components/AboutPageLayout";
import CollaborationForm from "@/components/CollaborationForm";
import VideoCarousel, { type CarouselVideo } from "@/components/VideoCarousel";
import siteCopy from "@/data/site-copy.json";

const TITLE = `Quiero colaborar · ${siteCopy.pageTitle}`;
const DESCRIPTION =
  "Colabora con No Es Inevitable creando piezas audiovisuales que informen sobre los riesgos existenciales de la IA.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, type: "website" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

// Ejemplos del tipo y la calidad de contenido que buscamos.
const EXAMPLES: CarouselVideo[] = [
  { id: "sQysEweaLjA", channel: "InsideAI", title: "We let AI buy a robot and a tank, it does exactly what experts warned" },
  { id: "9XlOaVItUgI", channel: "Species | Documenting AGI", title: "POV: You’re an AI Born 9 Seconds Ago" },
  { id: "uiPhOk1t3GU", channel: "Rational Animations", title: "The story of Omega-L and Omega-W" },
  { id: "RYn8d5hmKgw", channel: "The Diary Of A CEO", title: "He Turned Down $200 Million To Warn You: They Hid The 60-Page AI Report! | Nate Soares" },
  { id: "xkPbV3IRe4Y", channel: "Focus Features", title: "The AI Doc: Or How I Became an Apocaloptimist — Official Trailer" },
  { id: "iUrDib8uFVA", channel: "AI in Focus, with Aric Floyd", title: "Something terrifying is happening in AI" },
];

// Enlazada desde el reel de outreach (noesinevitable.org/quiero-colaborar).
export default function CollaboratePage() {
  return (
    <AboutPageLayout title="Quiero colaborar" href="/quiero-colaborar/" analyticsLocation="footer_collaborate">
      <p className={about.p}>
        {siteCopy.pageTitle} es una iniciativa ciudadana, independiente y
        apartidaria, que busca que los países hispanohablantes realicen
        acciones para reducir los riesgos existenciales de la IA.
      </p>
      <p className={about.p}>Para eso buscamos:</p>
      <ul className={about.ul}>
        <li>
          <strong className="text-ink">Comunicar</strong> los riesgos
          existenciales de la IA al público general
        </li>
        <li>
          <strong className="text-ink">Informar</strong> a nuestros
          representantes sobre cómo pueden mitigarlos
        </li>
      </ul>

      <h2 className={about.h2}>Estilo de comunicación</h2>
      <p className={about.p}>
        Para cumplir con el primer objetivo, buscamos crear contenido que
        informe sobre los riesgos existenciales de la IA y sus posibles
        soluciones, de manera:
      </p>
      <ul className={about.ul}>
        <li>
          <strong className="text-ink">Directa:</strong> afirmando que el
          desarrollo de IA trae consigo riesgos existenciales, y que los mismos
          se pueden evitar.
        </li>
        <li>
          <strong className="text-ink">Simple:</strong> usando lenguaje
          accesible para que el público en general pueda entender los riesgos y
          sus soluciones.
        </li>
        <li>
          <strong className="text-ink">Honesta:</strong> demostrando genuina
          preocupación por los riesgos existenciales de la IA, y genuino interés
          por evitarlos.
        </li>
        <li>
          <strong className="text-ink">Confiada:</strong> citando las
          declaraciones, artículos y reportes realizados por expertos en riesgos
          de la IA.
        </li>
        <li>
          <strong className="text-ink">Profesional:</strong> tratando el
          problema con la seriedad que se merece. Sin sensacionalismo, ataques a
          individuos, exageraciones ni minimizaciones, conspiracionismos o
          apocalipticismo inevitable.
        </li>
      </ul>

      <h2 className={about.h2}>Referencias</h2>
      <VideoCarousel videos={EXAMPLES} />

      <h2 className={about.h2}>Formulario</h2>
      <p className={about.p}>
        Si te interesa colaborar con {siteCopy.pageTitle}, completa el siguiente
        formulario y te contactaremos a la brevedad.
      </p>
      <CollaborationForm />
    </AboutPageLayout>
  );
}
