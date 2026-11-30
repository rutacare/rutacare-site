# rutacare-site

Сайт Ruta Care (Next.js + TypeScript + Tailwind CSS).

## Где работает

- Netlify, проект `rutacare`: https://rutacare.netlify.app (доступ по коду, кроме анкет).
- Домен https://rutacare.pl пока на хостинге SeoHost: там старая заглушка и анкеты.

## Анкеты для кандидаток

| Папка | Что это | Адрес |
|---|---|---|
| `public/anketa/` | Выбор языка анкеты (UA, RU), `noindex` | `/anketa` |
| `public/ankieta/` | Польская анкета (PL), `noindex` | `/ankieta` |

Анкеты открыты без кода (см. `proxy.ts`). До 30.11.2026 они лежали в корне
репозитория вместе с заглушкой `index.html` — эти файлы остались в истории git.

## Запуск

```bash
npm install
npm run dev
```

Откройте http://localhost:3000. Код доступа задаётся переменной `SITE_CODE` в `.env.local`.

## Выкладка на Netlify

```bash
npx netlify-cli deploy --build --prod
```

## Логотип

Логотип только из `Corporate Identity/logo/ruta-care-logo-master.svg`, правила — `Corporate Identity/BRAND.md`.
