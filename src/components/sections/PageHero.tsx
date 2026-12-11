import { ViewTransition } from "react";
import { Breadcrumbs, type Crumb } from "@/components/seo/Breadcrumbs";
import { Picture } from "@/components/ui/Picture";
import type { SiteImage } from "@/data/images";

type PageHeroProps = {
  title: string;
  lead: string;
  eyebrow?: string;
  image: SiteImage;
  crumbs: Crumb[];
  transitionName?: string;
};

/** Full-bleed cinematic hero for internal pages. */
export function PageHero({ title, lead, eyebrow, image, crumbs, transitionName }: PageHeroProps) {
  const pic = (
    <Picture
      image={image}
      sizes="100vw"
      priority
      className="absolute inset-0 -z-20 block"
      imgClassName="h-full w-full object-cover"
    />
  );
  return (
    <section className="relative isolate flex min-h-[88svh] items-end overflow-hidden">
      <div data-hero-media className="absolute inset-0 -z-20">
        {transitionName ? <ViewTransition name={transitionName}>{pic}</ViewTransition> : pic}
      </div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,var(--color-carbon)_8%,rgb(14_14_15/0.55)_55%,rgb(14_14_15/0.35))]" />
      <div className="container-x pb-16 pt-32 md:pb-24">
        <Breadcrumbs items={crumbs} />
        {eyebrow ? <p className="eyebrow mt-10 text-ash">{eyebrow}</p> : null}
        <h1 data-lines data-immediate className="mt-6 max-w-5xl font-display text-display-l leading-[1.02]">
          <span className="line"><span>{title}</span></span>
        </h1>
        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-ivory/85" data-reveal>{lead}</p>
      </div>
    </section>
  );
}
