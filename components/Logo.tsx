import Link from "next/link";

/** Временный логотип. Потом заменим на логотип из Corporate Identity. */
export default function Logo({ size = "md" }: { size?: "md" | "lg" }) {
  const box = size === "lg" ? "h-9 w-9" : "h-8 w-8";
  return (
    <Link href="/" className="flex items-center gap-2">
      <span className={`${box} flex items-center justify-center rounded-md bg-primary text-white`}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 21s-7-4.5-7-10a4 4 0 017-2.6A4 4 0 0119 11c0 5.5-7 10-7 10z" />
        </svg>
      </span>
      <span className={`${size === "lg" ? "text-2xl" : "text-xl"} font-medium text-primary`}>Логотип</span>
    </Link>
  );
}
