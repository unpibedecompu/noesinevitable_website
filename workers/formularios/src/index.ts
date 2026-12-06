/**
 * Recibe los formularios del sitio (POST JSON) y los manda por mail a
 * `MAIL_TO` con el binding `send_email` de Email Routing:
 *   - POST /colaborar → formulario de /quiero-colaborar/
 *   - POST /contacto  → formulario de /contacto/
 * Con "Responder" en el mail se le contesta directo a quien lo completó.
 *
 * No guarda nada: la respuesta sólo existe en el mail. Ver README.md.
 */
import { EmailMessage } from "cloudflare:email";
import { type Collaboration, validate } from "../../../lib/collaborate";
import { type ContactMessage, validateContact } from "../../../lib/contact";

interface Env {
  MAILER: SendEmail;
  MAIL_FROM: string;
  MAIL_TO: string;
  /** Lista separada por comas. */
  ALLOWED_ORIGINS: string;
}

/** Tope del cuerpo del POST (bytes), muy por encima de un formulario lleno. */
const MAX_BODY = 32_000;

interface Mail {
  subject: string;
  /** Nombre para el `Reply-To` ("" si no hay). */
  replyName: string;
  replyEmail: string;
  body: string;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const origin = request.headers.get("Origin") ?? "";
    const allowed = env.ALLOWED_ORIGINS.split(",").map((s) => s.trim());
    const cors: Record<string, string> = allowed.includes(origin)
      ? {
          "Access-Control-Allow-Origin": origin,
          "Access-Control-Allow-Methods": "POST, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type",
          Vary: "Origin",
        }
      : {};
    const json = (status: number, body: object) =>
      new Response(JSON.stringify(body), {
        status,
        headers: { "Content-Type": "application/json", ...cors },
      });

    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
    if (request.method !== "POST") return json(405, { error: "Método no permitido." });
    if (!allowed.includes(origin)) return json(403, { error: "Origen no permitido." });

    const path = new URL(request.url).pathname.replace(/\/+$/, "");
    if (path !== "/colaborar" && path !== "/contacto") return json(404, { error: "No encontrado." });

    const raw = await request.text();
    if (raw.length > MAX_BODY) return json(413, { error: "Formulario demasiado largo." });

    let data: Record<string, unknown>;
    try {
      data = JSON.parse(raw);
    } catch {
      return json(400, { error: "Formulario inválido." });
    }
    if (!data || typeof data !== "object") return json(400, { error: "Formulario inválido." });
    // Bot: el campo trampa está oculto para personas. Se responde "ok" para
    // no darle pistas, pero no se manda nada.
    if (typeof data.website === "string" && data.website.trim()) return json(200, { ok: true });

    let mail: Mail;
    if (path === "/colaborar") {
      const c = data as unknown as Collaboration;
      const error = validate(c);
      if (error) return json(400, { error });
      mail = collaborationMail(c);
    } else {
      const c = data as unknown as ContactMessage;
      const error = validateContact(c);
      if (error) return json(400, { error });
      mail = contactMail(c);
    }

    try {
      await sendMail(env, mail);
    } catch (e) {
      console.error("send_email falló", e);
      return json(502, { error: "No pudimos enviar el formulario. Intenta de nuevo en un rato." });
    }
    return json(200, { ok: true });
  },
};

/** Saca saltos de línea: lo que va en un header no puede tener CR/LF. */
const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ").trim();

/** Header con texto no-ASCII (RFC 2047). */
function encodeHeader(s: string): string {
  const bytes = new TextEncoder().encode(s);
  let bin = "";
  for (const b of bytes) bin += String.fromCharCode(b);
  return `=?UTF-8?B?${btoa(bin)}?=`;
}

function section(title: string, value: string): string[] {
  return [`## ${title}`, value.trim() || "—", ""];
}

function collaborationMail(c: Collaboration): Mail {
  const name = oneLine(c.name);
  const email = oneLine(c.email);
  const professions = [...c.professions];
  if (c.otherProfession.trim()) professions.push(`Otra: ${oneLine(c.otherProfession)}`);

  const body = [
    "Nueva respuesta del formulario de noesinevitable.org/quiero-colaborar/",
    "",
    ...section("Nombre completo", name),
    ...section("Correo electrónico", email),
    ...section("¿Te preocupan los riesgos de la IA? Si es así, ¿cuáles y por qué?", c.concerns),
    ...section("¿Qué experiencia previa tienes en comunicación?", c.experience),
    ...section("Pieza de la que está especialmente orgulloso/a", c.portfolio),
    ...section(
      "¿Con cuáles de las siguientes tienes experiencia?",
      professions.map((p) => `- ${p}`).join("\n"),
    ),
    ...section("¿Cómo conociste No Es Inevitable?", c.heardFrom),
    ...section("¿Hay algo más que debamos saber?", c.extra),
    "Para contestarle, responde este mail.",
  ].join("\n");
  return { subject: `Quiero colaborar: ${name}`, replyName: name, replyEmail: email, body };
}

function contactMail(c: ContactMessage): Mail {
  const email = oneLine(c.email);
  const subject = oneLine(c.subject);
  const body = [
    "Nuevo mensaje del formulario de noesinevitable.org/contacto/",
    "",
    ...section("De", email),
    ...section("Asunto", subject),
    ...section("Mensaje", c.message),
    "Para contestarle, responde este mail.",
  ].join("\n");
  return { subject: `Contacto: ${subject}`, replyName: "", replyEmail: email, body };
}

async function sendMail(env: Env, m: Mail): Promise<void> {
  const replyTo = m.replyName ? `${encodeHeader(m.replyName)} <${m.replyEmail}>` : m.replyEmail;
  const raw = [
    `From: noesinevitable.org <${env.MAIL_FROM}>`,
    `To: ${env.MAIL_TO}`,
    `Reply-To: ${replyTo}`,
    `Subject: ${encodeHeader(m.subject)}`,
    `Message-ID: <${crypto.randomUUID()}@noesinevitable.org>`,
    `Date: ${new Date().toUTCString()}`,
    "MIME-Version: 1.0",
    "Content-Type: text/plain; charset=utf-8",
    "Content-Transfer-Encoding: 8bit",
    "",
    m.body.replace(/\r?\n/g, "\r\n"),
  ].join("\r\n");
  await env.MAILER.send(new EmailMessage(env.MAIL_FROM, env.MAIL_TO, raw));
}
