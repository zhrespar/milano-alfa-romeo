"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePathname } from "next/navigation";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * Progressive-enhancement motion layer. Content is fully visible in SSR HTML;
 * this only animates elements marked with data attributes, and does nothing
 * when the user prefers reduced motion.
 *   [data-lines]   → children `.line > span` slide up (masked)
 *   [data-reveal]  → fade + rise on scroll
 *   [data-clip]    → clip-path reveal on scroll
 *   [data-count]   → numeric count-up (final value already in the HTML)
 *   [data-parallax] → background image drifts slower than the page (scrubbed)
 *   [data-hero-media] → hero image settles from a slight zoom, then drifts on scroll
 * Re-runs on every client-side navigation.
 */
export function MotionRoot() {
  const pathname = usePathname();
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray<HTMLElement>("[data-lines]").forEach((el) => {
        gsap.from(el.querySelectorAll(".line > span"), {
          yPercent: 110,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.08,
          scrollTrigger: el.hasAttribute("data-immediate") ? undefined : { trigger: el, start: "top 85%" },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          y: 24,
          autoAlpha: 0,
          duration: 0.7,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 88%" },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-clip]").forEach((el) => {
        gsap.from(el, {
          clipPath: "inset(0 0 100% 0)",
          duration: 1.1,
          ease: "power3.inOut",
          scrollTrigger: { trigger: el, start: "top 80%" },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-hero-media]").forEach((el) => {
        gsap.from(el, { scale: 1.12, duration: 2.4, ease: "power2.out" });
        gsap.to(el, {
          yPercent: 12,
          ease: "none",
          scrollTrigger: { trigger: el.parentElement, start: "top top", end: "bottom top", scrub: true },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        gsap.fromTo(
          el,
          { yPercent: -8 },
          {
            yPercent: 8,
            ease: "none",
            scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        const target = Number(el.dataset.count);
        const state = { v: 0 };
        gsap.to(state, {
          v: target,
          duration: 1.4,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 90%" },
          onUpdate: () => {
            el.textContent = Math.round(state.v).toLocaleString("tr-TR");
          },
        });
      });
    });
    return () => mm.revert();
  }, { dependencies: [pathname], revertOnUpdate: true });

  return null;
}
