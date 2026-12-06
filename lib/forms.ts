/**
 * Lo común a los formularios del sitio (/quiero-colaborar/ y /contacto/).
 * Los dos los recibe el Worker `noesinevitable-formularios`
 * (`workers/formularios/`), que manda cada respuesta por mail.
 */

/** URL base del Worker (ver workers/formularios/README.md). Termina en "/". */
export const FORMS_ENDPOINT = "https://noesinevitable-formularios.unpibedecompu.workers.dev/";

/** Dirección pública de contacto (Email Routing la reenvía a la casilla del proyecto). */
export const CONTACT_EMAIL = "contacto@noesinevitable.org";

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
