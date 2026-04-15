"use client";

import { useActionState, useEffect, useRef } from "react";
import {
  submitContactAction,
  type ContactFormState,
} from "@/app/actions/contact";
import type { Locale } from "@/lib/i18n";
import type { Messages } from "@/lib/messages";

const initialState: ContactFormState = {};

function fieldClassName(hasError: boolean) {
  return [
    "w-full min-h-[44px] rounded-md border bg-white/5 px-4 py-3 text-base text-zinc-100 outline-none transition-all duration-300 sm:text-sm",
    hasError
      ? "border-red-400/60 focus:border-red-400/80"
      : "border-white/15 focus:border-cyan-300/70",
  ].join(" ");
}

type ContactProps = {
  locale: Locale;
  copy: Messages["contact"];
};

export default function Contact({ locale, copy }: ContactProps) {
  const [state, formAction, isPending] = useActionState(
    submitContactAction,
    initialState,
  );
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.ok) {
      formRef.current?.reset();
    }
  }, [state.ok]);

  const errs = state.fieldErrors;

  return (
    <section id="contact" className="py-16 sm:py-20">
      <div className="container-luxbit">
        <h2 className="mb-8 text-2xl font-semibold md:text-3xl">{copy.title}</h2>

        <form
          ref={formRef}
          action={formAction}
          noValidate
          className="glass rounded-xl p-5 sm:p-6 md:p-8"
        >
          <input type="hidden" name="locale" value={locale} />

          <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2">
            <div className="min-w-0">
              <label
                htmlFor="name"
                className="mb-1.5 block text-xs font-medium text-zinc-400"
              >
                {copy.name}
              </label>
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder={copy.placeholderName}
                className={fieldClassName(Boolean(errs?.name))}
                aria-invalid={errs?.name ? true : undefined}
                aria-describedby={errs?.name ? "name-error" : undefined}
              />
              {errs?.name ? (
                <p id="name-error" className="mt-1.5 text-xs text-red-400" role="alert">
                  {errs.name}
                </p>
              ) : null}
            </div>

            <div className="min-w-0">
              <label
                htmlFor="email"
                className="mb-1.5 block text-xs font-medium text-zinc-400"
              >
                {copy.email}
              </label>
              <input
                id="email"
                name="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder={copy.placeholderEmail}
                className={fieldClassName(Boolean(errs?.email))}
                aria-invalid={errs?.email ? true : undefined}
                aria-describedby={errs?.email ? "email-error" : undefined}
              />
              {errs?.email ? (
                <p id="email-error" className="mt-1.5 text-xs text-red-400" role="alert">
                  {errs.email}
                </p>
              ) : null}
            </div>
          </div>

          <div className="mt-4 sm:mt-5">
            <label
              htmlFor="message"
              className="mb-1.5 block text-xs font-medium text-zinc-400"
            >
              {copy.message}
            </label>
            <textarea
              id="message"
              name="message"
              rows={6}
              placeholder={copy.placeholderMessage}
              className={`${fieldClassName(Boolean(errs?.message))} min-h-[140px] resize-y`}
              aria-invalid={errs?.message ? true : undefined}
              aria-describedby={errs?.message ? "message-error" : undefined}
            />
            {errs?.message ? (
              <p id="message-error" className="mt-1.5 text-xs text-red-400" role="alert">
                {errs.message}
              </p>
            ) : null}
          </div>

          {state.formError ? (
            <p className="mt-4 text-sm text-red-400" role="alert">
              {state.formError}
            </p>
          ) : null}

          {state.ok ? (
            <p className="mt-4 text-sm text-emerald-400" role="status">
              {copy.success}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={isPending}
            className="cyan-glow mt-5 flex min-h-[48px] w-full items-center justify-center rounded-md border border-cyan-300/70 bg-cyan-300/10 px-6 text-sm font-medium text-cyan-200 transition-all duration-300 enabled:hover:-translate-y-0.5 enabled:hover:bg-cyan-300/20 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
          >
            {isPending ? copy.sending : copy.submit}
          </button>
        </form>
      </div>
    </section>
  );
}
