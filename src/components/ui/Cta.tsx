import type { ComponentProps } from "react";

type CtaProps = ComponentProps<"a"> & { variant?: "solid" | "outline" };

export function Cta({ variant = "solid", className = "", children, ...props }: CtaProps) {
  const base =
    "group inline-flex min-h-12 items-center gap-3 px-6 text-sm font-medium tracking-wide transition-colors duration-300";
  const styles =
    variant === "solid"
      ? "bg-rosso text-white hover:bg-rosso-glow"
      : "border border-current/40 hover:border-current";
  return (
    <a className={`${base} ${styles} ${className}`} {...props}>
      {children}
      <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
        →
      </span>
    </a>
  );
}
