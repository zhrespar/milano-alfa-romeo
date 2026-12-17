import { BrandMarquee } from "@/components/sections/BrandMarquee";
import { Emergency } from "@/components/sections/Emergency";
import { Faq } from "@/components/sections/Faq";
import { Hero } from "@/components/sections/Hero";
import { Location } from "@/components/sections/Location";
import { Manifesto } from "@/components/sections/Manifesto";
import { Process } from "@/components/sections/Process";
import { ServicesIndex } from "@/components/sections/ServicesIndex";
import { Team } from "@/components/sections/Team";
import { JsonLd } from "@/components/seo/JsonLd";
import { homeFaqs } from "@/data/business";
import { faqSchema } from "@/lib/schema";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Manifesto />
      <ServicesIndex />
      <BrandMarquee />
      <Process />
      <Team index="05" />
      <Emergency />
      <Faq items={homeFaqs} index="06" showAllLink />
      <Location index="07" />
      <JsonLd data={faqSchema(homeFaqs)} />
    </>
  );
}
