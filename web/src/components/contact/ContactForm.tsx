"use client";

import { useActionState } from "react";
import { type ContactState, sendContact } from "@/actions/contact";
import { buttonClasses } from "@/components/shared/ButtonLink";
import { cn } from "@/lib/utils";

const field =
  "w-full rounded-[10px] border border-line bg-paper px-3.5 py-2.75 font-serif text-[0.92rem] text-ink";
const label = "mb-1.5 block font-heading text-[0.82rem] font-semibold";

export function ContactForm() {
  const [state, action, pending] = useActionState<ContactState, FormData>(
    sendContact,
    { status: "idle" },
  );

  if (state.status === "success") {
    return (
      <div
        role="status"
        className="rounded-panel border border-line bg-card p-7.5"
      >
        <p className="mb-2 font-heading text-lg font-semibold">
          Merci, votre message est bien parti !
        </p>
        <p className="text-ink-soft">Nous vous répondrons très vite.</p>
      </div>
    );
  }

  const err = state.fieldErrors ?? {};

  return (
    <form
      action={action}
      noValidate
      className="grid gap-4 rounded-panel border border-line bg-card p-7.5"
    >
      <div>
        <label htmlFor="name" className={label}>
          Nom
        </label>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          placeholder="Votre nom"
          required
          aria-invalid={Boolean(err.name)}
          aria-describedby={err.name ? "name-error" : undefined}
          className={field}
        />
        {err.name && (
          <p id="name-error" className="mt-1 text-[0.8rem] text-red">
            {err.name}
          </p>
        )}
      </div>
      <div>
        <label htmlFor="email" className={label}>
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="vous@exemple.com"
          required
          aria-invalid={Boolean(err.email)}
          aria-describedby={err.email ? "email-error" : undefined}
          className={field}
        />
        {err.email && (
          <p id="email-error" className="mt-1 text-[0.8rem] text-red">
            {err.email}
          </p>
        )}
      </div>
      <div>
        <label htmlFor="message" className={label}>
          Message
        </label>
        <textarea
          id="message"
          name="message"
          placeholder="Votre message..."
          required
          aria-invalid={Boolean(err.message)}
          aria-describedby={err.message ? "message-error" : undefined}
          className={cn(field, "min-h-27.5 resize-y")}
        />
        {err.message && (
          <p id="message-error" className="mt-1 text-[0.8rem] text-red">
            {err.message}
          </p>
        )}
      </div>
      {/* Piège à robots, masqué aux humains. */}
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label htmlFor="website">Ne pas remplir</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>
      {state.message && (
        <p role="alert" className="text-[0.88rem] text-red">
          {state.message}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className={cn(buttonClasses(), "disabled:opacity-60")}
      >
        {pending ? "Envoi…" : "Envoyer le message"}
      </button>
    </form>
  );
}
