"use client";

import { useState } from "react";
import {
  CONTACT_ENDPOINT,
  CONTACT_MAX,
  type ContactMessage,
  validateContact,
} from "@/lib/contact";
import { trackFunnel } from "@/lib/analytics";

const INPUT = "w-full rounded-lg border border-ink/15 bg-white px-3 py-2";
const LABEL = "mb-2 block text-sm font-semibold";

const EMPTY: ContactMessage = { email: "", subject: "", message: "", website: "" };

type Status = "idle" | "sending" | "sent" | "error";

/** Formulario de /contacto/: manda el mensaje al Worker `workers/formularios/`. */
export default function ContactMessageForm() {
  const [form, setForm] = useState<ContactMessage>(EMPTY);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  const set =
    (key: keyof ContactMessage) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value }));

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const problem = validateContact(form);
    if (problem) {
      setError(problem);
      setStatus("error");
      return;
    }
    setStatus("sending");
    setError(null);
    try {
      const res = await fetch(CONTACT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(data.error ?? "No pudimos enviar el mensaje.");
      setStatus("sent");
      trackFunnel("contact_submitted");
    } catch (err) {
      setError(
        err instanceof Error && err.message !== "Failed to fetch"
          ? err.message
          : "No pudimos enviar el mensaje. Revisa tu conexión e intenta de nuevo.",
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
        <h2 className="text-xl font-bold">¡Mensaje enviado!</h2>
        <p className="mx-auto mt-2 max-w-md text-ink/70">
          Te responderemos a <strong>{form.email.trim()}</strong>.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="mt-6 space-y-5 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-ink/5 sm:p-6"
    >
      <div>
        <label htmlFor="m-email" className={LABEL}>
          Tu correo electrónico
        </label>
        <input
          id="m-email"
          type="email"
          required
          autoComplete="email"
          maxLength={CONTACT_MAX.email}
          value={form.email}
          onChange={set("email")}
          className={INPUT}
        />
      </div>

      <div>
        <label htmlFor="m-subject" className={LABEL}>
          Asunto
        </label>
        <input
          id="m-subject"
          type="text"
          required
          maxLength={CONTACT_MAX.subject}
          value={form.subject}
          onChange={set("subject")}
          className={INPUT}
        />
      </div>

      <div>
        <label htmlFor="m-message" className={LABEL}>
          Mensaje
        </label>
        <textarea
          id="m-message"
          required
          rows={6}
          maxLength={CONTACT_MAX.message}
          value={form.message}
          onChange={set("message")}
          className={INPUT}
        />
      </div>

      {/* Campo trampa para bots: oculto para personas y lectores de pantalla. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="m-website">No completar</label>
        <input
          id="m-website"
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
        {status === "sending" ? "Enviando…" : "Enviar mensaje"}
      </button>
    </form>
  );
}
