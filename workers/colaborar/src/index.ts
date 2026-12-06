/**
 * Recibe el formulario de /quiero-colaborar/ (POST JSON desde el sitio) y lo
 * manda por mail a `MAIL_TO` con el binding `send_email` de Email Routing.
 * Con "Responder" en el mail se le contesta directo a quien lo completó.
 *
 * No guarda nada: la respuesta sólo existe en el mail. Ver README.md.
 */
import { EmailMessage } from "cloudflare:email";
import { type Collaboration, validate } from "../../../lib/collaborate";

interface Env {
  MAILER: SendEmail;
  MAIL_FROM: string;
  MAIL_TO: string;
  /** Lista separada por comas. */
  ALLOWED_ORIGINS: string;
}

/** Tope del cuerpo del POST (bytes), muy por encima de un formulario lleno. */
const MAX_BODY = 32_000;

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

    const raw = await request.text();
    if (raw.length > MAX_BODY) return json(413, { error: "Formulario demasiado largo." });

    let c: Collaboration;
    try {
      c = JSON.parse(raw);
    } catch {
      return json(400, { error: "Formulario inválido." });
    }
    // Bot: el campo trampa está oculto para personas. Se responde "ok" para
    // no darle pistas, pero no se manda nada.
    if (c && typeof c.website === "string" && c.website.trim()) return json(200, { ok: true });

    const error = c && typeof c === "object" ? validate(c) : "Formulario inválido.";
    if (error) return json(400, { error });

    try {
      await sendMail(env, c);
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

async function sendMail(env: Env, c: Collaboration): Promise<void> {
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
  ]
    .join("\n")
    .replace(/\r?\n/g, "\r\n");

  const raw = [
    `From: noesinevitable.org <${env.MAIL_FROM}>`,
    `To: ${env.MAIL_TO}`,
    `Reply-To: ${encodeHeader(name)} <${email}>`,
    `Subject: ${encodeHeader(`Quiero colaborar: ${name}`)}`,
    `Message-ID: <${crypto.randomUUID()}@noesinevitable.org>`,
    `Date: ${new Date().toUTCString()}`,
    "MIME-Version: 1.0",
    "Content-Type: text/plain; charset=utf-8",
    "Content-Transfer-Encoding: 8bit",
    "",
    body,
  ].join("\r\n");
  await env.MAILER.send(new EmailMessage(env.MAIL_FROM, env.MAIL_TO, raw));
}
