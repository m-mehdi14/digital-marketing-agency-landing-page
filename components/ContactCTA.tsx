"use client";

import type { FormEvent } from "react";
import { contactSection } from "@/lib/content";

export default function ContactCTA() {
  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: data.get("name"),
      email: data.get("email"),
      company: data.get("company"),
      message: data.get("message"),
    };
    // TODO: Replace with real content — wire to API or form service
    console.log("NovaPeak contact form:", payload);
  }

  return (
    <section
      id="contact"
      className="border-t border-divider bg-surface px-4 py-20 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-lg text-center">
        <h2 className="font-display text-4xl uppercase tracking-wide text-text-primary sm:text-5xl md:text-6xl">
          {contactSection.heading}
        </h2>
        <p className="mt-4 font-sans text-base text-text-muted sm:text-lg">
          {contactSection.subcopy}
        </p>
        <form
          className="mt-12 space-y-4 text-left"
          onSubmit={handleSubmit}
          noValidate
        >
          <div>
            <label htmlFor="contact-name" className="sr-only">
              {contactSection.fields.name}
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              placeholder={contactSection.fields.name}
              autoComplete="name"
              className="w-full border border-border-subtle bg-card px-4 py-3 font-sans text-sm text-text-primary placeholder:text-text-muted focus:border-accent focus:outline-none focus:ring-0"
            />
          </div>
          <div>
            <label htmlFor="contact-email" className="sr-only">
              {contactSection.fields.email}
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              placeholder={contactSection.fields.email}
              autoComplete="email"
              className="w-full border border-border-subtle bg-card px-4 py-3 font-sans text-sm text-text-primary placeholder:text-text-muted focus:border-accent focus:outline-none focus:ring-0"
            />
          </div>
          <div>
            <label htmlFor="contact-company" className="sr-only">
              {contactSection.fields.company}
            </label>
            <input
              id="contact-company"
              name="company"
              type="text"
              placeholder={contactSection.fields.company}
              autoComplete="organization"
              className="w-full border border-border-subtle bg-card px-4 py-3 font-sans text-sm text-text-primary placeholder:text-text-muted focus:border-accent focus:outline-none focus:ring-0"
            />
          </div>
          <div>
            <label htmlFor="contact-message" className="sr-only">
              {contactSection.fields.message}
            </label>
            <textarea
              id="contact-message"
              name="message"
              required
              rows={4}
              placeholder={contactSection.fields.message}
              className="w-full resize-y border border-border-subtle bg-card px-4 py-3 font-sans text-sm text-text-primary placeholder:text-text-muted focus:border-accent focus:outline-none focus:ring-0"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-accent py-4 font-sans text-sm font-semibold uppercase tracking-wide text-accent-fg transition-opacity hover:opacity-90"
          >
            {contactSection.submit} →
          </button>
        </form>
        <p className="mt-8 font-sans text-sm text-text-muted">
          {contactSection.emailLabel}{" "}
          <a
            href={`mailto:${contactSection.email}`}
            className="text-accent underline-offset-4 transition-opacity hover:opacity-80 hover:underline"
          >
            → {contactSection.email}
          </a>
        </p>
      </div>
    </section>
  );
}
