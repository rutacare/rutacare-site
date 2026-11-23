import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

// Фирменный шрифт Ruta-Care: Nunito — обычный (400), полужирный (600, заголовки/кнопки/меню) и жирный (700).
// latin-ext — польские буквы; cyrillic — пока на сайте русские тексты-заглушки.
const main = Nunito({
  subsets: ["latin", "latin-ext", "cyrillic"],
  weight: ["400", "600", "700"],
  variable: "--font-main",
});

export const metadata: Metadata = {
  title: "Ruta Care",
  description: "Временное описание сайта",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className={main.variable}>
      <body className="overflow-x-hidden">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
