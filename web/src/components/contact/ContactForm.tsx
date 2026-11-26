"use client";

import type { FormEvent } from "react";
import { buttonClasses } from "@/components/shared/ButtonLink";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

const field =
  "w-full rounded-[10px] border border-line bg-paper px-3.5 py-2.75 font-serif text-[0.92rem] text-ink";
const label = "mb-1.5 block font-heading text-[0.82rem] font-semibold";

/**
 * Formulaire de contact sans serveur : à l'envoi, ouvre la messagerie du
 * visiteur avec un email pré-rempli vers l'adresse de l'association
 * (`mailto:`). La validation est celle du navigateur (`required`, `type=email`).
 */
export function ContactForm() {
  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const subject = `Message du site — ${name}`;
    const body = `${message}\n\n— ${name}${email ? ` <${email}>` : ""}`;
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form
      onSubmit={handleSubmit}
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
          className={field}
        />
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
          className={field}
        />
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
          minLength={10}
          className={cn(field, "min-h-27.5 resize-y")}
        />
      </div>
      <button type="submit" className={buttonClasses()}>
        Envoyer le message
      </button>
      <p className="-mt-1 text-[0.78rem] text-ink-soft">
        Votre messagerie s'ouvre avec le message pré-rempli. Vous pouvez aussi
        écrire directement à{" "}
        <a href={`mailto:${SITE.email}`} className="text-green-ink">
          {SITE.email}
        </a>
        .
      </p>
    </form>
  );
}
