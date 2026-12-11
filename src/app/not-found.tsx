import type { Metadata } from "next";
import { Cta } from "@/components/ui/Cta";

export const metadata: Metadata = { title: "Sayfa bulunamadı", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="container-x flex min-h-dvh flex-col justify-center py-32">
      <p className="eyebrow text-rosso">404</p>
      <h1 className="mt-6 font-display text-display-l leading-none">Aradığınız sayfa bulunamadı.</h1>
      <p className="mt-6 max-w-lg text-ash">Sayfa taşınmış ya da kaldırılmış olabilir. Ana sayfadan devam edebilirsiniz.</p>
      <div className="mt-10">
        <Cta href="/">Ana sayfaya dön</Cta>
      </div>
    </section>
  );
}
