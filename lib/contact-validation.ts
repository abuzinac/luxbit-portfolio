/** Shared contact form validation (client + server) */

import type { Locale } from "@/lib/i18n";
import { getMessages } from "@/lib/messages";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type ContactFieldErrors = {
  name?: string;
  email?: string;
  message?: string;
};

export type ContactInput = {
  name: string;
  email: string;
  message: string;
};

export function validateContact(
  input: ContactInput,
  locale: Locale,
): ContactFieldErrors | null {
  const err = getMessages(locale).contact.errors;
  const errors: ContactFieldErrors = {};

  if (!input.name.trim()) {
    errors.name = err.nameRequired;
  }

  const email = input.email.trim();
  if (!email) {
    errors.email = err.emailRequired;
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = err.emailInvalid;
  }

  if (!input.message.trim()) {
    errors.message = err.messageEmpty;
  }

  return Object.keys(errors).length > 0 ? errors : null;
}
