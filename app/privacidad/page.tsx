import type { Metadata } from "next";
import AboutPageLayout, { about } from "@/components/AboutPageLayout";
import siteCopy from "@/data/site-copy.json";

const TITLE = `Privacidad · ${siteCopy.pageTitle}`;
const DESCRIPTION =
  "Qué datos recibe No Es Inevitable cuando les escribes a tus representantes y qué hacemos con ellos.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, type: "website" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

// Mantener alineado con lo que hacen de verdad `lib/mailto.ts` (CC),
// `lib/mail-stats.ts` (conteo de personas), `lib/analytics.ts` (Umami),
// `app/layout.tsx` (Cloudflare Web Analytics) y
// `workers/cc-counter/` (qué se guarda del CC) y `workers/formularios/`
// (formularios de /quiero-colaborar/ y /contacto/, sólo por mail).
export default function PrivacyPage() {
  return (
    <AboutPageLayout title="Privacidad" href="/privacidad/" analyticsLocation="footer_privacy">
      <h2 className={about.h2}>El mail lo envías tú</h2>
      <p className={about.p}>
        El mensaje se abre en tu propio cliente de correo (Gmail, Outlook, la
        app de tu teléfono) y lo envías tú, desde tu cuenta. El sitio no envía
        mails en tu nombre. Tu nombre, provincia o departamento y sexo se usan
        sólo para armar el texto en tu navegador y no se mandan a ningún
        servidor.
      </p>

      <h2 className={about.h2}>La copia a registro@noesinevitable.org</h2>
      <p className={about.p}>
        El mail lleva una copia a registro@noesinevitable.org para que podamos
        contar cuántos mails recibe cada representante. Esa copia no se guarda
        ni la lee nadie: un programa automático anota el representante, el
        día y el país, y descarta el mail. No guardamos tu dirección, tu
        nombre ni el texto del mensaje.
      </p>

      <h2 className={about.h2}>Los formularios de colaboración y contacto</h2>
      <p className={about.p}>
        Si completas el formulario de{" "}
        <a className={about.a} href="/quiero-colaborar/">
          Quiero colaborar
        </a>{" "}
        o el de{" "}
        <a className={about.a} href="/contacto/">
          Contacto
        </a>
        , tus respuestas nos llegan por mail y las usamos sólo para responderte
        y, en el caso de Quiero colaborar, evaluar tu postulación. No se
        guardan en el sitio ni en ninguna base de datos.
      </p>

      <h2 className={about.h2}>Estadísticas del sitio</h2>
      <p className={about.p}>
        Usamos Umami y Cloudflare Web Analytics, dos herramientas de
        estadísticas que no usan cookies ni identifican a las personas, para saber cuántas visitas tiene el sitio,
        hasta qué paso del formulario llegan los usuarios y qué país y provincia o
        departamento se eligen. Cuando presionas
        &quot;Enviar&quot;, tu navegador nos avisa el país y la provincia o
        departamento.
      </p>

      <h2 className={about.h2}>Dónde está todo</h2>
      <p className={about.p}>
        El sitio, el contador y parte de las estadísticas funcionan en
        Cloudflare; el resto de las estadísticas, en Umami Cloud.
      </p>
      <p className={about.p}>
        Las estadísticas se guardan hasta dos años; los contadores de la cantidad de
        mails enviados por representante y cantidad de personas por provincia
        o departamento se guardan
        mientras dure la iniciativa.
      </p>

      <h2 className={about.h2}>Consultas</h2>
      <p className={about.p}>
        El responsable de los datos es Lucas Vitali, fundador de{" "}
        {siteCopy.pageTitle}. Para cualquier consulta o pedido sobre
        privacidad, escríbenos a{" "}
        <a className={about.a} href="mailto:contacto@noesinevitable.org">
          contacto@noesinevitable.org
        </a>
        .
      </p>
    </AboutPageLayout>
  );
}
