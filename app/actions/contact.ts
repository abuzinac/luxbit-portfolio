"use server";

import { validateContact } from "@/lib/contact-validation";
import { sendContactNotification } from "@/lib/contact-email";
import { defaultLocale, isLocale, type Locale } from "@/lib/i18n";
import { getMessages } from "@/lib/messages";

export type ContactFormState = {
  ok?: boolean;
  fieldErrors?: {
    name?: string;
    email?: string;
    message?: string;
  };
  formError?: string;
};

export async function submitContactAction(
  _prevState: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  const rawLocale = String(formData.get("locale") ?? defaultLocale);
  const locale: Locale = isLocale(rawLocale) ? rawLocale : defaultLocale;
  const t = getMessages(locale);

  const input = {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    message: String(formData.get("message") ?? ""),
  };

  const invalid = validateContact(input, locale);
  if (invalid) {
    return { fieldErrors: invalid };
  }

  const result = await sendContactNotification({
    name: input.name,
    email: input.email,
    message: input.message,
    locale,
  });

  if (!result.ok) {
    console.error("[contact]", result.error);
    return { formError: t.contact.errors.sendFailed };
  }

  return { ok: true };
}
