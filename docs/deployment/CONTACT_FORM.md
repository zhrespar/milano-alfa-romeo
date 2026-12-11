# Contact form (/iletisim)

- Validation: Zod (`src/lib/contact/schema.ts`) on the server via a Server Action (`src/app/iletisim/actions.ts`); native `required`/`type` attributes give basic client hints. Works without JavaScript (progressive enhancement).
- Spam: hidden honeypot field `website`. Add rate limiting / Turnstile at the hosting layer if spam appears.
- KVKK: a required consent checkbox. **The aydınlatma metni link is pending** (client/legal must supply the text).
- Delivery (`src/lib/contact/deliver.ts`), selected by env:
  - `CONTACT_FORM_PROVIDER` empty → nothing is sent; the form shows "Mesajınız gönderilemedi" and the phone number. **It never shows success without a backend.**
  - `CONTACT_FORM_PROVIDER=webhook` → POST JSON to `CONTACT_FORM_WEBHOOK_URL` (optional bearer `CONTACT_FORM_API_KEY`, recipient `CONTACT_FORM_TO_EMAIL`). Success only on a 2xx response.
  - An e-mail provider (e.g. Resend, Postmark, SMTP) can be added once the client chooses one (paid service → needs approval).
- Personal data is not logged or stored by the site.
