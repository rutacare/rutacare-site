// Меню сайта и список страниц-заготовок («Страница в разработке»).
// Главная — "/", остальные пока пустые.

export type NavLink = { label: string; href: string };
export type NavItem = { label: string; href?: string; children?: NavLink[] };

export const pages: NavLink[] = [
  { label: "Главная 1", href: "/" },
  { label: "Главная 2", href: "/home-2" },
  { label: "Главная 3", href: "/home-3" },
  { label: "О нас", href: "/about" },
  { label: "Услуги", href: "/services" },
  { label: "Детали услуги", href: "/service-details" },
  { label: "Команда", href: "/team" },
  { label: "Детали сотрудника", href: "/team-details" },
  { label: "Варианты ухода", href: "/living-options" },
  { label: "Отзывы", href: "/testimonials" },
  { label: "Карьера", href: "/career" },
  { label: "Детали вакансии", href: "/career-details" },
  { label: "Контакты", href: "/contact" },
  { label: "Цены", href: "/pricing" },
  { label: "События", href: "/events" },
  { label: "Детали события", href: "/event-details" },
  { label: "Портфолио", href: "/portfolio" },
  { label: "FAQ", href: "/faq" },
  { label: "Блог", href: "/blog" },
  { label: "Статья блога", href: "/blog-details" },
  { label: "Магазин", href: "/shop" },
  { label: "Товар", href: "/shop-details" },
  { label: "Стайлгайд", href: "/style-guide" },
  { label: "404", href: "/404-page" },
  { label: "Корзина", href: "/cart" },
];

// Страницы авторов отзывов (в меню не показываются)
export const authorPages: NavLink[] = [
  { label: "Автор отзыва 1", href: "/author-1" },
  { label: "Автор отзыва 2", href: "/author-2" },
  { label: "Автор отзыва 3", href: "/author-3" },
];

const p = (href: string) => pages.find((x) => x.href === href)!;

export const nav: NavItem[] = [
  {
    label: "О нас",
    children: [p("/about"), p("/team"), p("/career"), p("/testimonials"), p("/faq")],
  },
  { label: "Услуги", children: [p("/services"), p("/service-details")] },
  { label: "Варианты ухода", href: "/living-options" },
  { label: "События", children: [p("/events"), p("/event-details")] },
  { label: "Все страницы" }, // мега-меню со всеми страницами
];

// Страницы, которые не показываются в меню «Все страницы» и в мобильном меню (сами страницы остаются)
export const hiddenFromAllPages = ["/", "/home-2", "/home-3", "/shop", "/404-page", "/style-guide", "/cart", "/pricing", "/shop-details"];

// Слаги всех страниц-заготовок (кроме главной)
// Прочие страницы вне меню
export const extraPages: NavLink[] = [{ label: "Лицензия", href: "/licensing" }];

export const stubPages = [...pages, ...authorPages, ...extraPages].filter((x) => x.href !== "/");
export const stubSlugs = stubPages.map((x) => x.href.slice(1));
