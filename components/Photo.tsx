import type { CSSProperties, MouseEventHandler } from "react";
import Image from "next/image";

/**
 * Фото в фигуре. Пока `src` не задан — временная заглушка.
 * `src` — путь к фото в папке public (например /photos/hero-woman-tea.png): фото заполняет фигуру целиком.
 * `note` — подсказка, какое фото потом поставить на это место.
 * Форма задаётся через className / style (border-radius, clip-path).
 */
export default function Photo({
  note,
  src,
  sizes = "(max-width: 640px) 200px, 300px",
  className = "",
  style,
  tone = "light",
  onMouseEnter,
  onMouseLeave,
}: {
  note: string;
  src?: string;
  /** какой ширины фото на экране — чтобы Next.js выбрал нужный размер */
  sizes?: string;
  className?: string;
  style?: CSSProperties;
  tone?: "light" | "dark";
  onMouseEnter?: MouseEventHandler<HTMLDivElement>;
  onMouseLeave?: MouseEventHandler<HTMLDivElement>;
}) {
  if (src) {
    return (
      <div
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        className={`relative overflow-hidden ${className}`}
        style={style}
      >
        <Image src={src} alt={note} fill sizes={sizes} className="object-cover" />
      </div>
    );
  }
  return (
    <div
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className={`relative flex items-center justify-center overflow-hidden ${
        tone === "light" ? "bg-placeholder text-ink/70" : "bg-white/25 text-white/90"
      } ${className}`}
      style={style}
    >
      <div className="pointer-events-none absolute inset-0 opacity-40 [background:repeating-linear-gradient(135deg,transparent_0_14px,rgba(255,255,255,.35)_14px_28px)]" />
      <div className="relative z-10 flex flex-col items-center gap-1 px-4 text-center">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <circle cx="9" cy="10" r="2" />
          <path d="M21 16l-5-5-8 8" />
        </svg>
        <span className="text-[11px] font-medium uppercase tracking-wide opacity-80">Фото</span>
        <span className="text-xs leading-snug">{note}</span>
      </div>
    </div>
  );
}
