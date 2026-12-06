"use client";

import { useState } from "react";
import {
  COLLABORATE_ENDPOINT,
  MAX_LEN,
  PROFESSIONS,
  type Collaboration,
  validate,
} from "@/lib/collaborate";
import { trackFunnel } from "@/lib/analytics";

const INPUT = "w-full rounded-lg border border-ink/15 bg-white px-3 py-2";
const LABEL = "mb-2 block text-sm font-semibold";
const HINT = "font-normal text-ink/50";

const EMPTY: Collaboration = {
  name: "",
  email: "",
  concerns: "",
  experience: "",
  portfolio: "",
  professions: [],
  otherProfession: "",
  heardFrom: "",
  extra: "",
  website: "",
};

type Status = "idle" | "sending" | "sent" | "error";

/** Formulario de /quiero-colaborar/: manda las respuestas al Worker `workers/formularios/`. */
export default function CollaborationForm() {
  const [form, setForm] = useState<Collaboration>(EMPTY);
  const [other, setOther] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  const set =
    (key: keyof Collaboration) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value }));

  function toggleProfession(p: string) {
    setForm((f) => ({
      ...f,
      professions: f.professions.includes(p)
        ? f.professions.filter((x) => x !== p)
        : [...f.professions, p],
    }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const payload = { ...form, otherProfession: other ? form.otherProfession : "" };
    const problem = validate(payload);
    if (problem) {
      setError(problem);
      setStatus("error");
      return;
    }
    setStatus("sending");
    setError(null);
    try {
      const res = await fetch(COLLABORATE_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(data.error ?? "No pudimos enviar el formulario.");
      setStatus("sent");
      trackFunnel("collaboration_submitted", { professions: payload.professions.length });
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      setError(
        err instanceof Error && err.message !== "Failed to fetch"
          ? err.message
          : "No pudimos enviar el formulario. Revisa tu conexión e intenta de nuevo.",
      );
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="mt-6 rounded-2xl bg-white p-6 text-center shadow-sm ring-1 ring-ink/5">
        <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-accent/20 text-2xl">
          ✓
        </div>
        <h2 className="text-xl font-bold">¡Gracias!</h2>
        <p className="mx-auto mt-2 max-w-md text-ink/70">
          Recibimos tus respuestas. Te contactaremos a la brevedad a{" "}
          <strong>{form.email.trim()}</strong>.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="mt-6 space-y-6 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-ink/5 sm:p-6"
    >
      <div>
        <label htmlFor="c-name" className={LABEL}>
          Nombre completo
        </label>
        <input
          id="c-name"
          type="text"
          required
          autoComplete="name"
          maxLength={MAX_LEN.name}
          value={form.name}
          onChange={set("name")}
          className={INPUT}
        />
      </div>

      <div>
        <label htmlFor="c-email" className={LABEL}>
          Correo electrónico
        </label>
        <input
          id="c-email"
          type="email"
          required
          autoComplete="email"
          maxLength={MAX_LEN.email}
          value={form.email}
          onChange={set("email")}
          className={INPUT}
        />
      </div>

      <div>
        <label htmlFor="c-concerns" className={LABEL}>
          ¿Te preocupan los riesgos de la IA? Si es así, ¿cuáles y por qué?
        </label>
        <textarea
          id="c-concerns"
          required
          rows={4}
          maxLength={MAX_LEN.concerns}
          value={form.concerns}
          onChange={set("concerns")}
          className={INPUT}
        />
      </div>

      <div>
        <label htmlFor="c-experience" className={LABEL}>
          ¿Qué experiencia previa tienes en comunicación?
        </label>
        <textarea
          id="c-experience"
          required
          rows={4}
          maxLength={MAX_LEN.experience}
          value={form.experience}
          onChange={set("experience")}
          className={INPUT}
        />
      </div>

      <div>
        <label htmlFor="c-portfolio" className={LABEL}>
          Comparte el enlace de un trabajo que hayas hecho del que estés especialmente orgulloso/a.{" "}
          <span className={HINT}>No hace falta que sea sobre IA.</span>
        </label>
        <input
          id="c-portfolio"
          type="url"
          inputMode="url"
          placeholder="https://"
          maxLength={MAX_LEN.portfolio}
          value={form.portfolio}
          onChange={set("portfolio")}
          className={INPUT}
        />
      </div>

      <fieldset>
        <legend className={LABEL}>¿Con cuáles de las siguientes tienes experiencia?</legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {PROFESSIONS.map((p) => (
            <label key={p} className="flex items-start gap-2 text-sm text-ink/80">
              <input
                type="checkbox"
                checked={form.professions.includes(p)}
                onChange={() => toggleProfession(p)}
                className="mt-0.5 h-4 w-4 shrink-0 accent-[#0a7357]"
              />
              {p}
            </label>
          ))}
          <label className="flex items-start gap-2 text-sm text-ink/80">
            <input
              type="checkbox"
              checked={other}
              onChange={() => setOther((o) => !o)}
              className="mt-0.5 h-4 w-4 shrink-0 accent-[#0a7357]"
            />
            Otra
          </label>
        </div>
        {other && (
          <input
            type="text"
            aria-label="Otra profesión (especificar)"
            placeholder="¿Cuál?"
            maxLength={MAX_LEN.otherProfession}
            value={form.otherProfession}
            onChange={set("otherProfession")}
            className={`${INPUT} mt-3`}
          />
        )}
      </fieldset>

      <div>
        <label htmlFor="c-heard" className={LABEL}>
          ¿Cómo conociste No Es Inevitable?
        </label>
        <input
          id="c-heard"
          type="text"
          maxLength={MAX_LEN.heardFrom}
          value={form.heardFrom}
          onChange={set("heardFrom")}
          className={INPUT}
        />
      </div>

      <div>
        <label htmlFor="c-extra" className={LABEL}>
          ¿Hay algo más que debamos saber?
        </label>
        <textarea
          id="c-extra"
          rows={3}
          maxLength={MAX_LEN.extra}
          value={form.extra}
          onChange={set("extra")}
          className={INPUT}
        />
      </div>

      {/* Campo trampa para bots: oculto para personas y lectores de pantalla. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="c-website">No completar</label>
        <input
          id="c-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={set("website")}
        />
      </div>

      {status === "error" && error && (
        <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-800">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full rounded-full bg-accent px-4 py-3 font-semibold text-ink transition hover:bg-accent-dark disabled:cursor-not-allowed disabled:opacity-40"
      >
        {status === "sending" ? "Enviando…" : "Enviar"}
      </button>

      <p className="text-xs text-ink/50">
        Usamos tus respuestas sólo para evaluar tu postulación y contactarte.{" "}
        <a href="/privacidad/" className="underline underline-offset-2">
          Más sobre privacidad
        </a>
      </p>
    </form>
  );
}
