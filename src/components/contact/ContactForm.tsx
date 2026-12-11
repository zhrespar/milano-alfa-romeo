"use client";

import { useActionState } from "react";
import { submitContact } from "@/app/iletisim/actions";
import type { ContactState } from "@/lib/contact/schema";
import { business } from "@/data/business";

type Props = { services: { slug: string; title: string }[] };

const field =
  "mt-2 block w-full border-b border-carbon/30 bg-transparent py-3 text-lg outline-none transition-colors focus:border-rosso aria-[invalid=true]:border-rosso";

export function ContactForm({ services }: Props) {
  const [state, action, pending] = useActionState<ContactState, FormData>(submitContact, { status: "idle" });
  const v = "values" in state ? state.values : {};
  const err = state.status === "invalid" ? state.errors : {};

  if (state.status === "sent") {
    return (
      <p role="status" className="border-l-2 border-rosso pl-6 font-display text-h3">
        Mesajınız bize ulaştı. En kısa sürede sizi arayacağız.
      </p>
    );
  }

  const input = (name: keyof typeof err, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <div>
      <label htmlFor={`f-${name}`} className="text-sm font-medium">{label}</label>
      <input
        id={`f-${name}`}
        name={name}
        defaultValue={v[name] ?? ""}
        aria-invalid={err[name] ? true : undefined}
        aria-describedby={err[name] ? `e-${name}` : undefined}
        className={field}
        {...props}
      />
      {err[name] ? <p id={`e-${name}`} className="mt-2 text-sm text-rosso">{err[name]}</p> : null}
    </div>
  );

  return (
    <form action={action} noValidate className="grid gap-8" key={state.status === "invalid" ? JSON.stringify(v) : "f"}>
      {state.status === "unavailable" || state.status === "error" ? (
        <div role="alert" className="border-l-2 border-rosso bg-rosso/5 p-6">
          <p className="font-medium">Mesajınız gönderilemedi.</p>
          <p className="mt-2 text-stone">
            {state.status === "unavailable"
              ? "Çevrim içi form şu anda aktif değil."
              : "Teknik bir sorun oluştu."}{" "}
            Lütfen bizi <a href={`tel:${business.phone.e164}`} className="underline decoration-rosso underline-offset-4">{business.phone.display}</a>{" "}
            numarasından arayın.
          </p>
        </div>
      ) : null}
      <div className="grid gap-8 sm:grid-cols-2">
        {input("name", "Ad soyad *", { autoComplete: "name", required: true })}
        {input("phone", "Telefon *", { type: "tel", autoComplete: "tel", inputMode: "tel", required: true })}
        {input("email", "E-posta", { type: "email", autoComplete: "email" })}
        {input("vehicle", "Araç (marka, model)", { placeholder: "Örn. Alfa Romeo Giulietta" })}
      </div>
      <div>
        <label htmlFor="f-service" className="text-sm font-medium">İlgilendiğiniz hizmet</label>
        <select id="f-service" name="service" defaultValue={v.service ?? ""} className={field}>
          <option value="">Seçiniz</option>
          {services.map((s) => <option key={s.slug} value={s.slug}>{s.title}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="f-message" className="text-sm font-medium">Mesajınız *</label>
        <textarea
          id="f-message"
          name="message"
          rows={5}
          required
          defaultValue={v.message ?? ""}
          aria-invalid={err.message ? true : undefined}
          aria-describedby={err.message ? "e-message" : undefined}
          className={field}
        />
        {err.message ? <p id="e-message" className="mt-2 text-sm text-rosso">{err.message}</p> : null}
      </div>
      {/* Honeypot: hidden from people and assistive tech. */}
      <div aria-hidden className="absolute -left-[9999px]">
        <label>Web sitesi<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <div>
        <label className="flex items-start gap-3 text-sm text-stone">
          <input type="checkbox" name="consent" required aria-invalid={err.consent ? true : undefined} aria-describedby={err.consent ? "e-consent" : undefined} className="mt-1 size-4 accent-rosso" />
          {/* TODO(KVKK): link the aydınlatma metni once the client provides it. */}
          <span>Bilgilerimin, talebime dönüş yapılması amacıyla 6698 sayılı KVKK kapsamında işlenmesini kabul ediyorum.</span>
        </label>
        {err.consent ? <p id="e-consent" className="mt-2 text-sm text-rosso">{err.consent}</p> : null}
      </div>
      <div>
        <button type="submit" disabled={pending} className="inline-flex items-center gap-3 bg-rosso px-7 py-4 text-sm font-medium text-ivory transition-colors hover:bg-rosso-glow disabled:opacity-60">
          {pending ? "Gönderiliyor…" : "Gönder"} <span aria-hidden>→</span>
        </button>
      </div>
    </form>
  );
}
