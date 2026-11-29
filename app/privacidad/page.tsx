import type { Metadata } from "next";
import AboutPageLayout, { about, Pending } from "@/components/AboutPageLayout";
import siteCopy from "@/data/site-copy.json";

const TITLE = `Privacidad · ${siteCopy.pageTitle}`;
const DESCRIPTION =
  "Qué datos recibe No Es Inevitable cuando le escribís a tus representantes y qué hacemos con ellos.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, type: "website" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

// Mantener alineado con lo que hacen de verdad `lib/mailto.ts` (CC),
// `lib/mail-stats.ts` (conteo de personas), `lib/analytics.ts` (Umami) y
// `workers/cc-counter/` (qué se guarda del CC).
export default function PrivacyPage() {
  return (
    <AboutPageLayout title="Privacidad" href="/privacidad/" analyticsLocation="footer_privacy">
      <h2 className={about.h2}>El mail lo mandás vos</h2>
      <p className={about.p}>
        El mensaje se abre en tu propio cliente de correo (Gmail, Outlook, la
        app de tu celular) y lo mandás vos, desde tu cuenta. El sitio no envía
        mails en tu nombre. Tu nombre, provincia o departamento y sexo se usan
        sólo para armar el texto en tu navegador y no se mandan a ningún
        servidor nuestro.
      </p>

      <h2 className={about.h2}>La copia a registro@noesinevitable.org</h2>
      <p className={about.p}>
        El mail lleva una copia a registro@noesinevitable.org para que podamos
        contar cuántos mails recibe cada representante. Esa copia no se guarda
        ni la lee nadie: un programa automático anota el representante, el
        día y el país, y descarta el mail. No guardamos tu dirección, tu
        nombre ni el texto del mensaje.
      </p>
      <p className={about.p}>
        Si preferís que no se cuente, podés borrar esa dirección de la copia
        antes de enviar.
      </p>

      <h2 className={about.h2}>Estadísticas del sitio</h2>
      <p className={about.p}>
        Usamos Umami, una herramienta de estadísticas que no usa cookies ni
        identifica a las personas, para saber cuántas visitas tiene el sitio,
        en qué paso del formulario se queda la gente y qué país y provincia o
        departamento se eligen. Cuando apretás
        &quot;Enviar&quot;, tu navegador nos avisa el país y la provincia o
        departamento (sin ningún dato tuyo) para el contador de personas, y
        guarda una marca local para no contarte dos veces.
      </p>

      <h2 className={about.h2}>Dónde está todo</h2>
      <p className={about.p}>
        El sitio y el contador funcionan en Cloudflare; las estadísticas, en
        Umami Cloud.
      </p>

      <h2 className={about.h2}>Consultas</h2>
      <Pending>
        responsable de los datos y mail de contacto para consultas o pedidos
        sobre privacidad.
      </Pending>
    </AboutPageLayout>
  );
}
