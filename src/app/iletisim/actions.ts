"use server";

import { deliverContact } from "@/lib/contact/deliver";
import { contactSchema, type ContactInput, type ContactState } from "@/lib/contact/schema";

const fields = ["name", "phone", "email", "vehicle", "service", "message"] as const;

export async function submitContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const values = Object.fromEntries(fields.map((f) => [f, String(formData.get(f) ?? "")]));

  // Honeypot: real users never see or fill this field. Pretend nothing happened, send nothing.
  if (String(formData.get("website") ?? "") !== "") return { status: "idle" };

  const parsed = contactSchema.safeParse({ ...values, consent: formData.get("consent") ?? "" });
  if (!parsed.success) {
    const errors: Partial<Record<keyof ContactInput, string>> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as keyof ContactInput;
      errors[key] ??= issue.message;
    }
    return { status: "invalid", errors, values };
  }

  const result = await deliverContact(parsed.data);
  if (result === "sent") return { status: "sent" };
  return { status: result, values };
}
