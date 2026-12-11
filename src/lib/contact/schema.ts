import { z } from "zod";
import { services } from "@/data/services";

/** Contact form validation, shared by the server action and tests. Messages are Turkish (shown to users). */
export const contactSchema = z.object({
  name: z.string().trim().min(2, "Lütfen adınızı ve soyadınızı yazın.").max(80),
  phone: z
    .string()
    .trim()
    .transform((v) => v.replace(/[\s()-]/g, ""))
    .pipe(z.string().regex(/^(\+90|0)?5\d{9}$|^(\+90|0)?[2-4]\d{9}$/, "Lütfen geçerli bir telefon numarası yazın.")),
  email: z.union([z.literal(""), z.email("Lütfen geçerli bir e-posta adresi yazın.")]),
  vehicle: z.string().trim().max(80),
  service: z.union([z.literal(""), z.enum(services.map((s) => s.slug) as [string, ...string[]])]),
  message: z.string().trim().min(10, "Mesajınız en az 10 karakter olmalı.").max(2000),
  consent: z.literal("on", { error: "Devam etmek için onay vermeniz gerekiyor." }),
});

export type ContactInput = z.infer<typeof contactSchema>;

export type ContactState =
  | { status: "idle" }
  | { status: "invalid"; errors: Partial<Record<keyof ContactInput, string>>; values: Record<string, string> }
  /** No delivery provider configured: the message was NOT sent, and the UI must say so. */
  | { status: "unavailable"; values: Record<string, string> }
  | { status: "error"; values: Record<string, string> }
  | { status: "sent" };
