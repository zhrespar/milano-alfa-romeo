"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Wordmark } from "@/components/ui/Wordmark";
import { business } from "@/data/business";
import { navItems } from "./nav";

export function Header() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        solid || open ? "bg-carbon/95 backdrop-blur-sm" : "bg-transparent"
      }`}
    >
      <div className="container-x flex h-18 items-center justify-between gap-6 py-4">
        <Link href="/" className="text-ivory" aria-label="Milano Alfa ana sayfa">
          <Wordmark className="h-5 w-auto md:h-6" />
        </Link>

        <nav aria-label="Ana menü" className="hidden md:block">
          <ul className="flex items-center gap-10 text-sm">
            {navItems.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="text-ivory/80 transition-colors hover:text-ivory">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href={`tel:${business.phone.e164}`}
          className="hidden text-sm text-ivory/80 transition-colors hover:text-ivory md:inline"
        >
          {business.phone.display}
        </a>

        <button
          ref={menuButton}
          type="button"
          className="flex h-11 w-11 items-center justify-center md:hidden"
          aria-expanded={open}
          aria-controls="mobil-menu"
          aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
          onClick={() => setOpen((v) => !v)}
        >
          <span aria-hidden className="relative block h-3 w-6">
            <span className={`absolute left-0 top-0 h-px w-6 bg-ivory transition-transform duration-300 ${open ? "translate-y-1.5 rotate-45" : ""}`} />
            <span className={`absolute bottom-0 left-0 h-px w-6 bg-ivory transition-transform duration-300 ${open ? "-translate-y-1.5 -rotate-45" : ""}`} />
          </span>
        </button>
      </div>

      <nav
        id="mobil-menu"
        aria-label="Mobil menü"
        hidden={!open}
        className="container-x h-[calc(100dvh-4.5rem)] bg-carbon pb-10 pt-8 md:hidden"
      >
        <ul className="space-y-2">
          {navItems.map((item, i) => (
            <li key={item.href} className="border-b border-silver/15">
              <a
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex items-baseline gap-4 py-4 font-display text-4xl"
              >
                <span className="text-sm text-rosso">0{i + 1}</span>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-sm text-ash">
          <a href={`tel:${business.phone.e164}`}>{business.phone.display}</a>
        </p>
      </nav>
    </header>
  );
}
