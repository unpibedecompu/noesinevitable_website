/**
 * Formulario de /contacto/. Lo comparten la página
 * (`components/ContactMessageForm.tsx`) y el Worker que lo manda por mail
 * (`workers/formularios/`): si se cambia algo acá, volver a deployar ese Worker.
 */
// Ruta relativa (no "@/"): el Worker importa este archivo.
import { EMAIL_RE, FORMS_ENDPOINT } from "./forms";

export const CONTACT_ENDPOINT = `${FORMS_ENDPOINT}contacto`;

export interface ContactMessage {
  email: string;
  subject: string;
  message: string;
  /** Campo trampa: invisible para personas; si viene lleno es un bot. */
  website?: string;
}

export const CONTACT_MAX = { email: 254, subject: 200, message: 5000 } as const;

/** Devuelve el primer error (en castellano) o `null` si está todo bien. */
export function validateContact(c: ContactMessage): string | null {
  for (const k of Object.keys(CONTACT_MAX) as (keyof typeof CONTACT_MAX)[]) {
    if (typeof c[k] !== "string") return "Formulario incompleto.";
    if (c[k].length > CONTACT_MAX[k]) return "Alguna respuesta es demasiado larga.";
  }
  if (!EMAIL_RE.test(c.email.trim())) return "El correo electrónico no es válido.";
  if (!c.subject.trim()) return "Falta el asunto.";
  if (!c.message.trim()) return "Falta el mensaje.";
  return null;
}
