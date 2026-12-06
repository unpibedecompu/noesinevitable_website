/**
 * Formulario de /quiero-colaborar/. Lo comparten la página
 * (`components/CollaborationForm.tsx`) y el Worker que manda cada respuesta
 * por mail (`workers/colaborar/`): si se cambia algo acá, volver a deployar
 * ese Worker.
 */

/** URL del Worker `noesinevitable-colaborar` (ver workers/colaborar/README.md). */
export const COLLABORATE_ENDPOINT =
  "https://noesinevitable-colaborar.unpibedecompu.workers.dev/";

export const PROFESSIONS = [
  "Actuación",
  "Animación / motion graphics",
  "Cine",
  "Creación de contenido",
  "Dirección / producción audiovisual",
  "Diseño gráfico",
  "Divulgación científica",
  "Edición de video",
  "Filmación / manejo de cámara",
  "Gestión de redes sociales / community management",
  "Guion",
  "Ilustración",
  "Investigación / periodismo",
  "Locución",
  "Producción de podcasts",
  "Realización de documentales",
  "Sonido / música",
] as const;

export interface Collaboration {
  name: string;
  email: string;
  concerns: string;
  experience: string;
  portfolio: string;
  professions: string[];
  /** Texto libre de "Otra (especificar)". */
  otherProfession: string;
  heardFrom: string;
  extra: string;
  /** Campo trampa: invisible para personas; si viene lleno es un bot. */
  website?: string;
}

/** Largo máximo de cada campo de texto. */
export const MAX_LEN = {
  name: 120,
  email: 254,
  concerns: 3000,
  experience: 3000,
  portfolio: 500,
  otherProfession: 200,
  heardFrom: 500,
  extra: 3000,
} as const;

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Devuelve el primer error (en castellano) o `null` si está todo bien. */
export function validate(c: Collaboration): string | null {
  if (!c.name.trim()) return "Falta tu nombre.";
  if (!EMAIL_RE.test(c.email.trim())) return "El correo electrónico no es válido.";
  if (!c.concerns.trim()) return "Cuéntanos si te preocupan los riesgos de la IA.";
  if (!c.experience.trim()) return "Cuéntanos tu experiencia en comunicación.";
  for (const [k, max] of Object.entries(MAX_LEN)) {
    const v = c[k as keyof typeof MAX_LEN];
    if (typeof v !== "string") return "Formulario incompleto.";
    if (v.length > max) return "Alguna respuesta es demasiado larga.";
  }
  if (!Array.isArray(c.professions) || c.professions.length > PROFESSIONS.length) {
    return "Formulario incompleto.";
  }
  if (c.professions.some((p) => !(PROFESSIONS as readonly string[]).includes(p))) {
    return "Formulario incompleto.";
  }
  return null;
}
