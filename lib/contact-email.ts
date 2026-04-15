import { Resend } from "resend";
import type { Locale } from "@/lib/i18n";

const DEFAULT_CONTACT_TO = "luxbitdev@gmail.com";
const DEFAULT_FROM = "Luxbit <onboarding@resend.dev>";

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function truncateSubjectPart(s: string, max: number): string {
  const t = s.trim();
  return t.length <= max ? t : `${t.slice(0, max - 1)}…`;
}

export async function sendContactNotification(params: {
  name: string;
  email: string;
  message: string;
  locale: Locale;
}): Promise<{ ok: true } | { ok: false; error: string }> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey?.trim()) {
    return { ok: false, error: "Missing RESEND_API_KEY" };
  }

  const to = process.env.CONTACT_TO_EMAIL?.trim() || DEFAULT_CONTACT_TO;
  const from = process.env.RESEND_FROM?.trim() || DEFAULT_FROM;

  const nameTrim = params.name.trim();
  const emailTrim = params.email.trim();
  const messageTrim = params.message.trim();

  const subject =
    params.locale === "hr"
      ? `[Luxbit] Novi upit — ${truncateSubjectPart(nameTrim, 72)}`
      : `[Luxbit] New message — ${truncateSubjectPart(nameTrim, 72)}`;

  const resend = new Resend(apiKey);

  const safeName = escapeHtml(nameTrim);
  const safeEmail = escapeHtml(emailTrim);
  const safeMessage = escapeHtml(messageTrim).replace(/\n/g, "<br/>");

  const html = `
    <p><strong>Name</strong><br/>${safeName}</p>
    <p><strong>Email</strong><br/><a href="mailto:${safeEmail}">${safeEmail}</a></p>
    <p><strong>Locale</strong> ${params.locale}</p>
    <hr style="border:none;border-top:1px solid #ccc;margin:16px 0" />
    <p>${safeMessage}</p>
  `;

  const text = [
    `Name: ${nameTrim}`,
    `Email: ${emailTrim}`,
    `Locale: ${params.locale}`,
    "",
    messageTrim,
  ].join("\n");

  try {
    const { data, error } = await resend.emails.send({
      from,
      to: [to],
      replyTo: emailTrim,
      subject,
      html,
      text,
    });

    if (error) {
      return { ok: false, error: error.message };
    }
    if (!data?.id) {
      return { ok: false, error: "No message id returned from email provider." };
    }
    return { ok: true };
  } catch (e) {
    const msg = e instanceof Error ? e.message : "Unknown error";
    return { ok: false, error: msg };
  }
}
