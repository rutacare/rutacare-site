import Link from "next/link";
import type { ReactNode } from "react";

/** Маленькая надпись над заголовком секции с точкой слева. */
export function Eyebrow({
  children,
  dot = "primary",
  className = "",
}: {
  children: ReactNode;
  dot?: "primary" | "accent" | "white";
  className?: string;
}) {
  const dotColor = dot === "accent" ? "bg-accent" : dot === "white" ? "bg-white" : "bg-primary";
  return (
    <div className={`mb-4 flex items-center gap-2 text-base font-medium uppercase tracking-wide ${className}`}>
      <span className={`h-2 w-2 rounded-full ${dotColor}`} />
      {children}
    </div>
  );
}

type Variant = "mint" | "slate" | "primary" | "accent";

const variants: Record<Variant, string> = {
  mint: "bg-mint text-ink hover:bg-accent",
  slate: "bg-slate text-white hover:bg-accent hover:text-ink",
  primary: "bg-primary text-white hover:bg-primary-dark",
  accent: "bg-accent text-ink hover:bg-mint",
};

/** Кнопка-пилюля. При наведении меняет цвет (как в оригинале). */
export function Button({
  href,
  children,
  variant = "mint",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center rounded-full px-8 py-2.5 text-lg font-medium transition-colors duration-300 ${variants[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}
