import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Анкеты для кандидаток (из репозитория rutacare-site): обычные HTML-страницы в public/anketa и public/ankieta.
  // Открываются по адресам /anketa и /ankieta, Google их не индексирует (noindex в самих страницах).
  async rewrites() {
    return [
      { source: "/anketa", destination: "/anketa/index.html" },
      { source: "/ankieta", destination: "/ankieta/index.html" },
    ];
  },
};

export default nextConfig;
