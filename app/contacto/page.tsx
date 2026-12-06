import type { Metadata } from "next";
import AboutPageLayout, { about } from "@/components/AboutPageLayout";
import ContactMessageForm from "@/components/ContactMessageForm";
import { CONTACT_EMAIL } from "@/lib/forms";
import siteCopy from "@/data/site-copy.json";

const TITLE = `Contacto · ${siteCopy.pageTitle}`;
const DESCRIPTION = "Escríbenos: prensa, despachos legislativos y público general.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, type: "website" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

export default function ContactPage() {
  return (
    <AboutPageLayout title="Contacto" href="/contacto/" analyticsLocation="footer_contact">
      <p className={about.p}>
        Para prensa, despachos legislativos y público general, escríbenos con
        este formulario.
      </p>

      <ContactMessageForm />

      <p className={about.p}>
        Si lo prefieres, también puedes escribirnos directamente a{" "}
        <a className={about.a} href={`mailto:${CONTACT_EMAIL}`}>
          {CONTACT_EMAIL}
        </a>
        .
      </p>
    </AboutPageLayout>
  );
}
