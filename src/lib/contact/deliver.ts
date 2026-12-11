import type { ContactInput } from "./schema";

export type DeliveryResult = "sent" | "unavailable" | "error";

/**
 * Delivers a contact message. Provider is chosen by env (see .env.example):
 * - unset            → "unavailable" (nothing is sent; the form tells the user to call instead)
 * - "webhook"        → POST JSON to CONTACT_FORM_WEBHOOK_URL with a bearer CONTACT_FORM_API_KEY
 * Add e-mail providers here once the client picks one (docs/deployment/CONTACT_FORM.md).
 */
export async function deliverContact(input: ContactInput): Promise<DeliveryResult> {
  const provider = process.env.CONTACT_FORM_PROVIDER?.trim();
  if (!provider) return "unavailable";
  if (provider !== "webhook") {
    console.error(`contact form: unknown CONTACT_FORM_PROVIDER "${provider}"`);
    return "unavailable";
  }
  const url = process.env.CONTACT_FORM_WEBHOOK_URL;
  if (!url) return "unavailable";
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        ...(process.env.CONTACT_FORM_API_KEY ? { authorization: `Bearer ${process.env.CONTACT_FORM_API_KEY}` } : {}),
      },
      body: JSON.stringify({ ...input, to: process.env.CONTACT_FORM_TO_EMAIL, source: "milanoalfaromeo.com/iletisim" }),
      signal: AbortSignal.timeout(8000),
    });
    return res.ok ? "sent" : "error";
  } catch {
    return "error";
  }
}
