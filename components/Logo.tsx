import Image from "next/image";
import Link from "next/link";

/**
 * Логотип Ruta-Care (цветной, горизонтальный — слой Color_horizontal
 * из Corporate Identity/logo/ruta-care-logo-master.svg).
 */
export default function Logo({ size = "md" }: { size?: "md" | "lg" }) {
  const h = size === "lg" ? 56 : 48;
  const w = Math.round((h * 2211.1) / 520);
  return (
    <Link href="/" className="flex items-center" aria-label="Ruta-Care — на главную">
      <Image src="/logo/ruta-care-logo-horizontal.svg" alt="Ruta-Care" width={w} height={h} priority={size === "md"} />
    </Link>
  );
}
