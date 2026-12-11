import type { Metadata, Viewport } from "next";
import { ViewTransition } from "react";
import { Bodoni_Moda, Instrument_Sans } from "next/font/google";
import { MotionRoot } from "@/components/animations/MotionRoot";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { JsonLd } from "@/components/seo/JsonLd";
import { business } from "@/data/business";
import { businessSchema, websiteSchema } from "@/lib/schema";
import { isProduction, siteUrl } from "@/lib/site";
import "./globals.css";

const bodoni = Bodoni_Moda({
  variable: "--font-bodoni",
  subsets: ["latin", "latin-ext"],
  style: ["normal", "italic"],
  display: "swap",
});

const instrument = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Milano Alfa | Maslak'ta 1998'den beri özel oto servis",
    template: "%s | Milano Alfa",
  },
  description: business.description,
  applicationName: business.name,
  alternates: { canonical: "/" },
  robots: isProduction ? { index: true, follow: true } : { index: false, follow: false },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    siteName: business.name,
    url: "/",
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#0e0e0f",
  colorScheme: "dark light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="tr" className={`${bodoni.variable} ${instrument.variable} antialiased`}>
      <body className="min-h-dvh bg-carbon text-ivory">
        <a
          href="#icerik"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-rosso focus:px-4 focus:py-2 focus:text-white"
        >
          İçeriğe geç
        </a>
        <Header />
        <main id="icerik">
          <ViewTransition>{children}</ViewTransition>
        </main>
        <Footer />
        <MobileActionBar />
        <JsonLd data={businessSchema()} />
        <JsonLd data={websiteSchema()} />
        <MotionRoot />
      </body>
    </html>
  );
}
